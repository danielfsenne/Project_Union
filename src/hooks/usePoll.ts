"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { getPollStatus } from "@/lib/utils";
import type { PollWithStatus } from "@/types/poll";

export function usePoll(id: string) {
  const [poll, setPoll] = useState<PollWithStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPoll = useCallback(async () => {
    const { data, error: fetchError } = await supabase
      .from("polls")
      .select("*, options:poll_options(*)")
      .eq("id", id)
      .single();

    if (fetchError) {
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    if (data) {
      setPoll({
        ...data,
        options: data.options ?? [],
        status: getPollStatus(data),
      });
    }
    setLoading(false);
  }, [id]);

  useEffect(() => {
    fetchPoll();

    const channel = supabase
      .channel(`poll-options-${id}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "poll_options",
          filter: `poll_id=eq.${id}`,
        },
        (payload) => {
          setPoll((prev) => {
            if (!prev) return prev;
            const updatedOptions = prev.options.map((opt) =>
              opt.id === payload.new.id
                ? { ...opt, votes: (payload.new as { votes: number }).votes }
                : opt
            );
            return { ...prev, options: updatedOptions };
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [id, fetchPoll]);

  return { poll, loading, error, refetch: fetchPoll };
}
