import type { Route } from "./+types/detail";
import { receptek } from "~/recept";

export async function loader({
  params,
}: {
  params: Record<string, string>;
}) {
  const { id } = params;

  return receptek.find((r) => r.id === id);
}
