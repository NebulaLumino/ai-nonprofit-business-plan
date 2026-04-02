import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { nonprofitName, mission, programs, targetPopulation, geographicArea, fundingSources, yearsOperating, staffSize } = body;

    if (!nonprofitName || !mission) {
      return NextResponse.json({ error: "Nonprofit name and mission are required." }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured." }, { status: 500 });

    const prompt = `You are an expert nonprofit organizational development consultant. Generate a comprehensive nonprofit business plan and Theory of Change based on:

**Organization:**
- Name: ${nonprofitName}
- Mission: ${mission}
- Programs: ${programs || "Not specified"}
- Target Population: ${targetPopulation || "Not specified"}
- Geographic Area: ${geographicArea || "Not specified"}
- Funding Sources: ${fundingSources || "Not specified"}
- Years Operating: ${yearsOperating || "New organization"}
- Staff Size: ${staffSize || "Not specified"}

Generate a complete business plan package with:

## 1. Business Plan Summary
A 1-paragraph executive summary of ${nonprofitName} including mission, programs, impact, and growth trajectory.

## 2. Theory of Change
Create a detailed Theory of Change with:
- **VISION**: Long-term systemic change you want to see
- **IMPACT**: Ultimate outcome for beneficiaries
- **OUTCOMES**: Medium-term changes in knowledge, behavior, or condition
  - Outcome 1: [Description + indicators]
  - Outcome 2: [Description + indicators]
  - Outcome 3: [Description + indicators]
- **OUTPUTS**: Tangible products/services delivered
- **ACTIVITIES**: Programs and services you provide
- **INPUTS**: Resources invested (staff, funding, volunteers, partners)

Include a clear logic chain connecting inputs → activities → outputs → outcomes → impact.

## 3. Strategic Goals (3-Year Horizon)
List 4-5 SMART strategic goals organized by:
- Program Expansion
- Fundraising & Sustainability
- Organizational Capacity
- Community Engagement

## 4. Revenue Model & Diversification
Explain current funding sources and recommend a diversified revenue strategy including:
- Foundation grants
- Individual giving (pyramid)
- Government contracts
- Earned revenue
- Corporate partnerships

## 5. Key Performance Indicators
Recommend 8-10 KPIs across program effectiveness, financial health, and organizational capacity.

Format with clear headers. Use tables where appropriate for the Theory of Change logic model.`;

    const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 3500 }),
    });

    if (!response.ok) return NextResponse.json({ error: `DeepSeek API error: ${await response.text()}` }, { status: 502 });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || "No content generated." });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Internal server error" }, { status: 500 });
  }
}
