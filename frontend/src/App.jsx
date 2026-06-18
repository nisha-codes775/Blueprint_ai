import { useState } from "react";
import axios from "axios";
import SectionCard from "./components/SectionCard";
import ArchitectureDiagram from "./components/ArchitectureDiagram";
import { toPng } from "html-to-image";

function App() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generateArchitecture = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        "https://blueprint-ai-azwh.onrender.com/generate-architecture",
        { prompt }
      );

      setResult(response.data);

      const metricsResponse = await axios.get(
        "https://blueprint-ai-azwh.onrender.com/metrics"
      );

      setMetrics(metricsResponse.data);
    } catch (error) {
      console.log(error);
      setError("Generation failed — the repair engine may be unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  const copyBlueprint = async () => {

  if (!result) {
    alert("Generate blueprint first!");
    return;
  }

  const blueprintText = JSON.stringify(result, null, 2);

  try {

    await navigator.clipboard.writeText(blueprintText);

    alert("Blueprint copied successfully!");

  } catch (error) {

    const textarea = document.createElement("textarea");

    textarea.value = blueprintText;

    document.body.appendChild(textarea);

    textarea.select();

    document.execCommand("copy");

    document.body.removeChild(textarea);

    alert("Blueprint copied successfully!");

  }

};

const downloadBlueprint = () => {

  if (!result) {
    alert("Generate blueprint first!");
    return;
  }

  const fileData = JSON.stringify(result, null, 2);

  const blob = new Blob(
    [fileData],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "BlueprintAI-Architecture.json";

  link.click();

  URL.revokeObjectURL(url);

};
const downloadDiagram = async () => {

  const element = document.querySelector(
    ".react-flow"
  );

  if (!element) {
    alert("Diagram not found");
    return;
  }


  const image = await toPng(element);


  const link = document.createElement("a");

  link.download = "BlueprintAI-Diagram.png";

  link.href = image;

  link.click();

};

  /* ── Safely extracted data with fallbacks ── */
  const features = result?.intent?.features ?? [];
  const roles = result?.architecture?.roles ?? [];
  const databaseTables = result?.architecture?.databaseTables ?? [];
  const apiRoutes = result?.architecture?.apiRoutes ?? [];
  const authRoles = result?.architecture?.authSystem?.roles ?? {};
  const premiumFeatures = result?.architecture?.businessLogic?.premiumFeatures ?? [];
  const m = metrics ?? {};

  /* ── Method badge class helper ── */
  const methodClass = (method) => {
    const m = (method || "").toUpperCase();
    if (m === "GET") return "badge-get";
    if (m === "POST") return "badge-post";
    if (m === "PUT") return "badge-put";
    if (m === "PATCH") return "badge-patch";
    if (m === "DELETE") return "badge-delete";
    return "bg-surface-2 border border-line text-text-dim";
  };

  return (
    <div className="blueprint-grid min-h-screen">
      {/* ── Corner crop marks ── */}
      <div className="corner-mark-tl" />
      <div className="corner-mark-tr" />
      <div className="corner-mark-bl" />
      <div className="corner-mark-br" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* ═══════════════════ HERO ═══════════════════ */}
        <header className="text-center pt-12 pb-2">
          <div className="inline-flex items-center gap-2 mb-4 border border-gold-dim/40 rounded-[2px] px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.15em] text-gold-dim font-bold uppercase">
              Architecture Generator — Rev. 02
            </span>
          </div>
          <h1 className="font-mono font-extrabold text-5xl sm:text-6xl md:text-7xl leading-tight tracking-tight">
            <span className="text-text">Blueprint</span>
            <span className="text-gold">AI</span>
          </h1>
          <p className="font-mono text-xs sm:text-sm tracking-[0.08em] text-text-dim mt-3 uppercase">
            AI-powered software architecture generator
          </p>
        </header>

        {/* ═══════════════════ INPUT PANEL ═══════════════════ */}
        <section>
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[11px] tracking-[0.12em] text-gold-dim font-bold uppercase">
              Input — Spec
            </span>
            <span className="font-mono text-[10px] tracking-[0.1em] text-text-faint">
              / FIG.01
            </span>
            <div className="flex-1 h-px bg-line" />
          </div>

          <div className="card-bracket bg-surface border border-line rounded-[3px] p-5 space-y-4">
            <textarea
              className="w-full h-36 p-4 rounded-[2px] border border-line bg-ink text-text font-body text-sm placeholder:text-text-faint/60 focus:border-gold focus:outline-none resize-none transition-colors"
              placeholder="Build a CRM with login, dashboard and payments..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              {/* Example chips */}
              <div className="flex flex-wrap gap-2">
                {["CRM with auth", "E-commerce API", "SaaS dashboard"].map(
                  (ex, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(ex)}
                      className="font-mono text-[11px] tracking-[0.05em] text-text-dim border border-dashed border-text-faint/50 rounded-[2px] px-2.5 py-1 hover:border-gold-dim hover:text-gold transition-colors"
                    >
                      {ex}
                    </button>
                  )
                )}
              </div>

              {/* Generate button */}
              <button
                onClick={generateArchitecture}
                disabled={loading || !prompt.trim()}
                className="font-mono text-[11px] tracking-[0.12em] uppercase font-bold px-5 py-2.5 rounded-[2px] transition-all flex items-center gap-2
                  bg-gold text-ink hover:brightness-110
                  disabled:bg-surface-2 disabled:text-text-faint disabled:cursor-not-allowed disabled:hover:brightness-100"
              >
                {loading ? (
                  <>
                    <span className="inline-block w-3.5 h-3.5 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                    Generating
                  </>
                ) : (
                  <>
                    Generate
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      className="inline-block"
                    >
                      <path
                        d="M1 11L11 1M11 1H3M11 1V9"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        </section>

        {/* ═══════════════════ LOADING STATE ═══════════════════ */}
        {loading && (
          <div className="text-center space-y-3 py-6">
            <div className="h-px w-full max-w-md mx-auto relative overflow-hidden bg-line">
              <div className="drafting-sweep absolute inset-0" />
            </div>
            <p className="font-mono text-[11px] tracking-[0.08em] text-text-faint animate-pulse">
              Tracing entities, routes & tables&hellip;
            </p>
          </div>
        )}

        {/* ═══════════════════ ERROR STATE ═══════════════════ */}
        {error && (
          <div className="bg-error-bg border border-error-border rounded-[2px] p-4 font-mono text-[12px] text-red-300 tracking-[0.04em]">
            <span className="mr-2">⚠</span>
            {error}
          </div>
        )}

        {/* ═══════════════════ OUTPUT SECTION ═══════════════════ */}
        {result && !loading && (
          <section>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[11px] tracking-[0.12em] text-gold-dim font-bold uppercase">
                Output — Draft
              </span>
              <span className="font-mono text-[10px] tracking-[0.1em] text-text-faint">
                / FIG.02
              </span>
              <div className="flex-1 h-px bg-line" />
            </div>
            <div className="flex gap-3">

<button
  onClick={copyBlueprint}
  className="font-mono text-[11px] tracking-[0.08em] uppercase px-4 py-2 border border-gold-dim text-gold rounded-[2px] hover:bg-gold hover:text-ink transition"
>
  📋 Copy Blueprint
</button>

<button
 onClick={downloadDiagram}
 className="font-mono text-[11px] px-4 py-2 border rounded"
>
⬇ Download Diagram
</button>

</div>
            {/* Generated app name tag */}
            {result?.appName && (
              
              <div className="mb-5">
                <span className="inline-block font-mono text-[11px] tracking-[0.08em] text-gold-dim border border-gold-dim/40 rounded-[2px] px-3 py-1">
                  {result.appName}
                </span>
              </div>
            )}

            {/* Cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">

              {/* ─── FEATURES ─── */}
              <SectionCard title="Architecture Diagram">

<ArchitectureDiagram 
 architecture={result.architecture}
/>

</SectionCard>
              <SectionCard title="Features">
                {features.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {features.map((f, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] tracking-[0.04em] text-text border border-gold-dim/50 rounded-[2px] px-3 py-1"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No features specified
                  </p>
                )}
              </SectionCard>

              {/* ─── ROLES ─── */}
              <SectionCard title="Roles">
                {roles.length > 0 ? (
                  <div className="space-y-2">
                    {roles.map((r, i) => (
                      <div
                        key={i}
                        className="pl-3 border-l-[3px] border-gold-dim/60 py-1.5"
                      >
                        <span className="font-mono text-[12px] tracking-[0.04em] text-text">
                          {r}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No roles defined
                  </p>
                )}
              </SectionCard>

              {/* ─── DATABASE TABLES ─── */}
              <SectionCard title="Database Tables">
                {databaseTables.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {databaseTables.map((t, i) => (
                      <div
                        key={i}
                        className="bg-surface-2 border border-line rounded-[2px] p-3"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span className="w-2 h-2 bg-gold/80" />
                          <span className="font-mono text-[11px] tracking-[0.06em] text-gold-dim font-bold uppercase">
                            {t.table}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {(t.fields ?? []).map((f, j) => (
                            <span
                              key={j}
                              className="font-mono text-[10px] tracking-[0.03em] text-text-dim bg-line/50 border border-line rounded-[2px] px-1.5 py-0.5"
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No tables generated
                  </p>
                )}
              </SectionCard>

              {/* ─── API ROUTES ─── */}
              <SectionCard title="API Routes">
                {apiRoutes.length > 0 ? (
                  <div className="space-y-2">
                    {apiRoutes.map((r, i) => {
                      const method = (r.method || "").toUpperCase();
                      return (
                        <div
                          key={i}
                          className="flex items-center justify-between bg-surface-2 border border-line rounded-[2px] px-3 py-2"
                        >
                          <span className="font-mono text-[11px] tracking-[0.03em] text-text-dim truncate mr-3">
                            {r.route}
                          </span>
                          <span
                            className={`font-mono text-[10px] tracking-[0.08em] font-bold uppercase px-2 py-0.5 rounded-[2px] flex-shrink-0 ${methodClass(method)}`}
                          >
                            {method}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No routes defined
                  </p>
                )}
              </SectionCard>

              {/* ─── PERMISSIONS ─── */}
              <SectionCard title="Permissions">
                {Object.keys(authRoles).length > 0 ? (
                  <div className="space-y-3">
                    {Object.entries(authRoles).map(([role, perms], i) => (
                      <div
                        key={i}
                        className="border border-line rounded-[2px] p-3 bg-surface-2/50"
                      >
                        <span className="font-mono text-[11px] tracking-[0.1em] text-gold-dim font-bold uppercase block mb-2">
                          {role}
                        </span>
                        {(perms ?? []).length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {perms.map((p, j) => (
                              <span
                                key={j}
                                className="font-mono text-[10px] tracking-[0.03em] text-text-faint border border-line rounded-[2px] px-1.5 py-0.5"
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="font-mono text-[10px] italic text-text-faint tracking-[0.04em]">
                            — Standard access
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No permissions data
                  </p>
                )}
              </SectionCard>

              {/* ─── PREMIUM FEATURES ─── */}
              <SectionCard title="Premium Features">
                {premiumFeatures.length > 0 ? (
                  <div className="bg-gradient-to-br from-gold/[0.06] to-surface-2 border border-gold-dim/30 rounded-[2px] p-4 space-y-2">
                    {premiumFeatures.map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 font-mono text-[11px] tracking-[0.04em] text-text"
                      >
                        <span className="text-gold text-[13px] leading-none">✦</span>
                        {f}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                    No premium features
                  </p>
                )}
              </SectionCard>

              {/* ─── SYSTEM METRICS (spans full width) ─── */}
              <div className="lg:col-span-3">
                <SectionCard title="System Metrics">
                  {metrics ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: "Requests", value: m.totalRequests },
                        { label: "Success Rate", value: m.successRate },
                        { label: "Avg Latency", value: m.avgLatency, suffix: "ms" },
                        { label: "Repairs", value: m.repairedResponses },
                      ].map((stat, i) => (
                        <div
                          key={i}
                          className="bg-surface-2 border border-line rounded-[2px] p-4 text-center"
                        >
                          <p className="font-mono text-2xl sm:text-3xl font-extrabold text-gold leading-none mb-1">
                            {stat.value ?? "—"}
                            {stat.suffix && (
                              <span className="text-sm font-mono text-gold-dim ml-0.5">
                                {stat.suffix}
                              </span>
                            )}
                          </p>
                          <p className="font-mono text-[10px] tracking-[0.1em] text-text-faint uppercase font-bold">
                            {stat.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="font-mono text-[11px] italic text-text-faint tracking-[0.04em]">
                      No metrics available
                    </p>
                  )}
                </SectionCard>
              </div>

            </div>
          </section>
        )}
      </div>
    </div>
  );
}


export default App;