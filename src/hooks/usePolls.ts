"use client";

import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { getPollStatus } from "@/lib/utils";
import type { PollWithStatus, PollStatus } from "@/types/poll";

export function usePolls(filterStatus?: PollStatus | "all") {
  const [polls, setPolls] = useState<PollWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPolls = useCallback(async () => {
    setLoading(true);
    setError(null);

    const { data, error: fetchError } = await supabase
      .from("polls")
      .select("*, options:poll_options(*)")
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    const pollsWithStatus = (data ?? []).map((poll) => ({
      ...poll,
      options: poll.options ?? [],
      status: getPollStatus(poll),
    }));

    const filtered =
      !filterStatus || filterStatus === "all"
        ? pollsWithStatus
        : pollsWithStatus.filter((p) => p.status === filterStatus);

    setPolls(filtered);
    setLoading(false);
  }, [filterStatus]);

  useEffect(() => {
    fetchPolls();
  }, [fetchPolls]);

  return { polls, loading, error, refetch: fetchPolls };
}
