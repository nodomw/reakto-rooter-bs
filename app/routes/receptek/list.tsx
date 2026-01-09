import { receptek } from "~/recept";

export async function loader() {
  return receptek.map((r) => ({
    id: r.id,
    nev: r.nev,
  }));
}
