"use client";

import { PollForm } from "@/components/PollForm";
import { useCreatePoll } from "@/hooks/useCreatePoll";

export function CreatePollPageClient() {
  const { createPoll, loading, error } = useCreatePoll();

  return <PollForm onSubmit={createPoll} loading={loading} error={error} />;
}
