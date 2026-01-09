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

export default function ReceptDetailPage({
  loaderData,
}: Route.ComponentProps) {
  if (!loaderData) {
    return <h1>Recept nem található</h1>;
  }

  return (
    <div>
      <h1>{loaderData.nev}</h1>
      <p>{loaderData.leiras}</p>
    </div>
  );
}
