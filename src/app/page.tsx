"use client";

import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({
    nonprofitName: "",
    mission: "",
    programs: "",
    targetPopulation: "",
    geographicArea: "",
    fundingSources: "",
    yearsOperating: "",
    staffSize: "",
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nonprofitName || !form.mission) {
      setError("Please fill in nonprofit name and mission.");
      return;
    }
    setLoading(true);
    setError("");
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const renderMarkdown = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();
      if (trimmed.startsWith("## ")) {
        return <h2 key={i} className="text-xl font-bold text-amber-200 mt-6 mb-2">{trimmed.replace("## ", "")}</h2>;
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={i} className="text-base font-semibold text-amber-300 mt-4 mb-1">{trimmed.replace("### ", "")}</h3>;
      }
      if (trimmed.startsWith("**") && !trimmed.endsWith("**")) {
        return <p key={i} className="text-amber-100 font-semibold text-sm mt-3 mb-1">{trimmed.replace(/\*\*/g, "")}</p>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        return <li key={i} className="text-gray-300 text-sm leading-relaxed ml-4 mb-1">{trimmed.substring(2)}</li>;
      }
      if (trimmed === "") return <br key={i} />;
      return <p key={i} className="text-gray-300 text-sm leading-relaxed mb-1">{trimmed}</p>;
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="text-3xl">🏛️</span>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
              AI Nonprofit Business Plan & Theory of Change
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-2xl mx-auto">
            Generate comprehensive nonprofit business plans with theory of change logic models, strategic goals, and revenue diversification strategies.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-8 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Nonprofit Name *</label>
              <input name="nonprofitName" value={form.nonprofitName} onChange={handleChange} placeholder="Horizon Youth Services"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Years Operating</label>
              <input name="yearsOperating" value={form.yearsOperating} onChange={handleChange} placeholder="e.g., 5 years, New organization"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Mission Statement *</label>
            <textarea name="mission" value={form.mission} onChange={handleChange} rows={2}
              placeholder="Describe your nonprofit's mission in 1-2 sentences..."
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition resize-none" />
          </div>

          <div>
            <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Programs & Services</label>
            <textarea name="programs" value={form.programs} onChange={handleChange} rows={2}
              placeholder="e.g., After-school tutoring, job training, housing assistance, mental health counseling"
              className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition resize-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Target Population</label>
              <input name="targetPopulation" value={form.targetPopulation} onChange={handleChange} placeholder="e.g., Homeless youth ages 16-24"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Geographic Area</label>
              <input name="geographicArea" value={form.geographicArea} onChange={handleChange} placeholder="e.g., Detroit Metro Area, Michigan"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Funding Sources</label>
              <input name="fundingSources" value={form.fundingSources} onChange={handleChange} placeholder="e.g., Foundations, government grants, individual donors"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-amber-300 uppercase tracking-wider mb-1.5">Staff Size</label>
              <input name="staffSize" value={form.staffSize} onChange={handleChange} placeholder="e.g., 12 full-time, 5 part-time, 30 volunteers"
                className="w-full bg-gray-800/70 border border-gray-700 rounded-lg px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition" />
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading}
            className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-amber-900/30 text-sm">
            {loading ? "Generating Business Plan..." : "Generate Nonprofit Business Plan"}
          </button>
        </form>

        {result && (
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-amber-300">Generated Business Plan & Theory of Change</h2>
              <button onClick={() => navigator.clipboard.writeText(result)}
                className="text-xs text-gray-400 hover:text-amber-300 transition">📋 Copy</button>
            </div>
            <div className="space-y-0.5">{renderMarkdown(result)}</div>
          </div>
        )}
      </div>
    </main>
  );
}
