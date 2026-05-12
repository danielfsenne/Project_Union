"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import type { CreatePollFormData } from "@/lib/validations";

export function useCreatePoll() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createPoll = useCallback(
    async (data: CreatePollFormData) => {
      setLoading(true);
      setError(null);

      const { data: poll, error: pollError } = await supabase
        .from("polls")
        .insert({
          title: data.title,
          start_date: new Date(data.start_date).toISOString(),
          end_date: new Date(data.end_date).toISOString(),
        })
        .select()
        .single();

      if (pollError || !poll) {
        setError(pollError?.message ?? "Erro ao criar enquete");
        setLoading(false);
        return;
      }

      const optionsPayload = data.options.map((opt) => ({
        poll_id: poll.id,
        text: opt.text,
        votes: 0,
      }));

      const { error: optionsError } = await supabase
        .from("poll_options")
        .insert(optionsPayload);

      if (optionsError) {
        setError(optionsError.message);
        setLoading(false);
        return;
      }

      setLoading(false);
      router.push("/");
    },
    [router]
  );

  return { createPoll, loading, error };
}
