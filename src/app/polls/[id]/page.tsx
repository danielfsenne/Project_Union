export const dynamic = "force-dynamic";

import { PollDetailPageClient } from "./PollDetailPageClient";

interface Props {
  params: { id: string };
}

export default function PollDetailPage({ params }: Props) {
  return <PollDetailPageClient id={params.id} />;
}
