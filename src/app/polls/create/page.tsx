export const dynamic = "force-dynamic";

import Link from "next/link";
import { CreatePollPageClient } from "./CreatePollPageClient";

export default function CreatePollPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 hover:text-zinc-300 transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Voltar para enquetes
        </Link>
        <h1 className="text-2xl font-bold text-white">Nova enquete</h1>
        <p className="text-zinc-500 mt-1 text-sm">
          Crie uma enquete com múltiplas opções para que outros possam votar
        </p>
      </div>

      <div className="rounded-xl border border-surface-border bg-surface-secondary p-6">
        <CreatePollPageClient />
      </div>
    </div>
  );
}
