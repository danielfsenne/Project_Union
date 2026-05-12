"use client";

import { useState, useCallback } from "react";
import { supabase } from "@/lib/supabase";

export function useVote(pollId: string) {
  const [voting, setVoting] = useState(false);
  const [votedOptionId, setVotedOptionId] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem(`voted_poll_${pollId}`);
  });
  const [error, setError] = useState<string | null>(null);

  const vote = useCallback(
    async (optionId: string) => {
      if (votedOptionId) {
        setError("Você já votou nesta enquete.");
        return;
      }

      setVoting(true);
      setError(null);

      const { data: currentOption } = await supabase
        .from("poll_options")
        .select("votes")
        .eq("id", optionId)
        .single();

      if (!currentOption) {
        setError("Opção não encontrada.");
        setVoting(false);
        return;
      }

      const { error: updateError } = await supabase
        .from("poll_options")
        .update({ votes: currentOption.votes + 1 })
        .eq("id", optionId);

      if (updateError) {
        setError(updateError.message);
      } else {
        setVotedOptionId(optionId);
        localStorage.setItem(`voted_poll_${pollId}`, optionId);
      }

      setVoting(false);
    },
    [pollId, votedOptionId]
  );

  return { vote, voting, votedOptionId, error };
}
