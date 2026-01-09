import { useSearchParams } from "react-router";
import { receptek } from "~/recept";

export async function loader() {}

export function KeresesPage() {
  const [searchParams, setSearchParams] =
    useSearchParams();

  const results = receptek.filter((r) => {
    const q = searchParams.get("q");
    if (!q) return false;
    return r.nev
      .toLowerCase()
      .includes(q.toLowerCase());
  });

  return (
    <div>
      <h1>Keresés oldal</h1>
      <input
        type="text"
        value={searchParams.get("q") || ""}
        onChange={(e) =>
          setSearchParams({ q: e.target.value })
        }
        placeholder="Keresés..."
      />
      <p>
        Keresési kifejezés:{" "}
        {searchParams.get("q") || "nincs megadva"}
      </p>
      <ul>
        {results.map((r) => (
          <li key={r.id}>{r.nev}</li>
        ))}
      </ul>
    </div>
  );
}
