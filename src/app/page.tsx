export const dynamic = "force-dynamic";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PollList } from "@/components/PollList";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Enquetes</h1>
          <p className="text-zinc-500 mt-1 text-sm">
            Crie e participe de enquetes em tempo real
          </p>
        </div>
        <Link href="/polls/create">
          <Button size="md">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Nova enquete
          </Button>
        </Link>
      </div>

      <PollList />
    </div>
  );
}
