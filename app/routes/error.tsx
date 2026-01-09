import type { Route } from "./+types/error";

export async function loader({
  params,
}: Route.LoaderArgs) {
  throw new Response("Not Found", {
    status: 404,
  });
}
