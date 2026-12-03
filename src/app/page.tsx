import { Suspense } from "react";
import { connection } from "next/server";
import { readBuildInfo, stagesReached, STAGES } from "@/lib/build-info";

async function ReleaseCard() {
  await connection(); // runtime values: the same build shows a different environment per App Service
  const info = readBuildInfo();
  const reached = stagesReached(info.environment);

  return (
    <section className="glass rounded-3xl p-8 shadow-[0_0_80px_-30px_rgb(34_211_238/0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="pulse-dot inline-block size-2.5 rounded-full bg-aqua-400" aria-hidden />
          <span className="text-sm uppercase tracking-[0.2em] text-aqua-300/80">Running</span>
        </div>
        <span className="rounded-full border border-aqua-400/30 bg-aqua-400/10 px-3 py-1 font-mono text-sm text-aqua-300">
          {info.environment}
        </span>
      </div>

      <h2 className="mt-6 font-mono text-5xl font-semibold tracking-tight text-white">
        v{info.version}
      </h2>

      <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-cyan-100/50">Commit</dt>
          <dd className="font-mono text-cyan-50">{info.commit?.slice(0, 12) ?? "local build"}</dd>
        </div>
        <div>
          <dt className="text-cyan-100/50">Built at</dt>
          <dd className="font-mono text-cyan-50">{info.builtAt ?? "—"}</dd>
        </div>
      </dl>

      <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Release train">
        {STAGES.map((stage) => {
          const done = reached.includes(stage);
          return (
            <li key={stage} className="flex flex-col gap-2">
              <span
                className={`h-1.5 rounded-full ${done ? "bg-gradient-to-r from-cyan-glow to-aqua-400" : "bg-white/10"}`}
              />
              <span className={`font-mono text-xs uppercase ${done ? "text-aqua-300" : "text-white/30"}`}>
                {stage}
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-10 px-6 py-16">
      <header className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-aqua-400">DevSecOps standard</p>
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Build once.{" "}
          <span className="bg-gradient-to-r from-cyan-glow to-aqua-300 bg-clip-text text-transparent">Promote everywhere.</span>
        </h1>
        <p className="max-w-xl text-cyan-100/60">
          This page is the same artifact in every environment. The version comes from the release branch; the
          environment comes from the App Service settings at runtime.
        </p>
      </header>

      <Suspense fallback={<div className="glass h-72 animate-pulse rounded-3xl" />}>
        <ReleaseCard />
      </Suspense>

      <footer className="flex gap-4 font-mono text-xs text-white/40">
        <a className="hover:text-aqua-300" href="/api/health">/api/health</a>
        <a className="hover:text-aqua-300" href="/api/version">/api/version</a>
      </footer>
    </main>
  );
}
