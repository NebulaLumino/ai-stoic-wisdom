"use client";

import { useState } from "react";

export default function StoicWisdom() {
  const [challenge, setChallenge] = useState("");
  const [philosopher, setPhilosopher] = useState("all");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "output">("form");

  const handleGenerate = async () => {
    if (!challenge.trim()) return;
    setLoading(true);
    setOutput("");
    setActiveTab("output");

    const philosopherContext = philosopher === "all" ? "Marcus Aurelius, Epictetus, and Seneca" : philosopher === "marcus" ? "Marcus Aurelius (Meditations, Roman Emperor)" : philosopher === "epictetus" ? "Epictetus (Discourses, Handbook)" : "Seneca (Letters from a Stoic, Essays)";

    const prompt = `You are a scholar of Stoic philosophy — deeply versed in Marcus Aurelius, Epictetus, and Seneca. Apply their wisdom to help navigate the following life challenge with clarity, virtue, and resilience.

## The Challenge
${challenge}

## Primary Philosopher Focus
${philosopherContext}

## Generate ALL of the following sections:

### SITUATION FRAMING (Stoic Lens)
[Restate the challenge through a Stoic lens. What is truly in your control? What is not? What are the appearances vs. the reality of the situation? Use the Stoic distinction between things that depend on us (eph' hēmin) and those that do not (ouk eph' hēmin).]

### MARCUS AURELIUS'S PERSPECTIVE
[How would Marcus Aurelius — the philosopher-emperor who ruled while war and plague surrounded him — view and respond to this challenge? Include 2-3 direct quotes or paraphrases from Meditations that are relevant. Relate each quote to the specific challenge.]

### EPICTETUS'S TEACHING
[Epictetus — born a slave, freed, and exiled — taught that it's not what happens to us but how we respond that matters. How would his teachings apply here? Include the核心 teaching (from Discourses or the Enchiridion) and a practical reframe for the challenge.]

### SENECA'S WISDOM
[Seneca, the statesman and playwright, wrote extensively about hardship, loss, and anger. What would Seneca say? Include a relevant quote and its application. Also address any emotional dimension of the challenge — Seneca was particularly good at the psychology of suffering.]

### THE FOUR CARDINAL VIRTUES APPLIED
[Apply each of the four Stoic cardinal virtues to this challenge:]
- **Wisdom** — What does this situation actually require you to understand?
- **Courage** — What requires bravery here? (Not physical bravery, but moral and psychological)
- **Justice** — How should you act toward others in this situation?
- **Temperance** — What excess or deficiency should you avoid?

### PRACTICAL EXERCISES
[3-5 specific Stoic practices or exercises for this challenge — morning meditations, evening reviews, negative visualization, the view from above, etc. Be concrete and actionable.]

### A STOIC REFLECTION TO JOURNAL ON
[A 2-3 sentence reflective prompt — the kind Marcus might have written in his private journal — that the reader can sit with and answer for themselves]

### A STOIC PRECEPT (Your Personal Mantra)
[A short, memorable Stoic precept (2-3 sentences) that the reader can adopt as a guiding thought for this challenge]

Use markdown. Be warm but rigorous — Stoicism is practical philosophy, not cold detachment. Show the humanity in it.`;
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await res.json();
      setOutput(data.result || "No response generated.");
    } catch { setOutput("Error connecting to generation service."); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-2xl">🏛️</div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-600">
              Stoic Wisdom Engine
            </h1>
          </div>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Describe a personal challenge and receive guidance drawn from Marcus Aurelius, Epictetus, and Seneca — practical philosophy for modern difficulties.
          </p>
        </div>

        <div className="flex gap-1 bg-gray-800/50 rounded-xl p-1 mb-6 max-w-md mx-auto border border-gray-700">
          {(["form", "output"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40" : "text-gray-400 hover:text-gray-200"}`}>
              {tab === "form" ? "📝 Input" : "📖 Output"}
            </button>
          ))}
        </div>

        {activeTab === "form" && (
          <div className="space-y-5 max-w-2xl mx-auto">
            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-2">Your Challenge or Difficulty</label>
              <textarea value={challenge} onChange={(e) => setChallenge(e.target.value)} placeholder="e.g. I just received a difficult performance review. I'm anxious about an upcoming major decision. My relationship with a family member is strained..." rows={4} className="w-full bg-gray-900/80 border border-gray-600 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all resize-none" />
            </div>

            <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
              <label className="block text-sm font-medium text-gray-300 mb-3">Philosopher Focus</label>
              <div className="grid grid-cols-2 gap-3">
                {[{ value: "all", label: "All Three", desc: "Full Stoic synthesis" }, { value: "marcus", label: "Marcus Aurelius", desc: "Emperor's Meditations" }, { value: "epictetus", label: "Epictetus", desc: "Freedom & control" }, { value: "seneca", label: "Seneca", desc: "Letters & essays" }].map((opt) => (
                  <button key={opt.value} onClick={() => setPhilosopher(opt.value)} className={`py-2 px-3 rounded-xl border text-sm transition-all ${philosopher === opt.value ? "border-cyan-500/60 bg-cyan-500/10 text-cyan-400" : "border-gray-600 bg-gray-900/60 text-gray-400 hover:border-gray-500"}`}>
                    <div className="font-medium text-xs">{opt.label}</div>
                    <div className="text-xs mt-1 opacity-70">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleGenerate} disabled={!challenge.trim() || loading} className="w-full py-4 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500/20 to-cyan-600/20 border border-cyan-500/50 text-cyan-400 hover:from-cyan-500/30 hover:to-cyan-600/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all">
              {loading ? "⟳ Consulting the Stoic masters..." : "🏛️ Generate Stoic Guidance"}
            </button>
          </div>
        )}

        {activeTab === "output" && (
          <div className="max-w-3xl mx-auto">
            {loading ? (
              <div className="bg-gray-800/50 rounded-2xl p-12 border border-gray-700 text-center">
                <div className="text-4xl mb-4 animate-pulse">🏛️</div>
                <p className="text-gray-400 text-sm">Consulting Marcus, Epictetus, and Seneca...</p>
              </div>
            ) : output ? (
              <div className="bg-gray-800/50 rounded-2xl border border-gray-700">
                <div className="p-6"><div className="text-gray-100 leading-relaxed whitespace-pre-wrap font-mono text-xs" style={{ fontFamily: "monospace" }}>{output}</div></div>
                <div className="px-6 pb-4"><button onClick={() => setActiveTab("form")} className="text-xs text-gray-500 hover:text-gray-300 transition-colors">← New challenge</button></div>
              </div>
            ) : (
              <div className="text-center text-gray-600 py-16 text-sm">Your Stoic guidance will appear here...</div>
            )}
          </div>
        )}
        <p className="text-center text-gray-600 text-xs mt-8">Powered by DeepSeek · Cycle 49 · Stoic Philosophy</p>
      </div>
    </div>
  );
}
