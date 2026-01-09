import { receptek } from "~/recept";
import {
  useNavigate,
  useParams,
} from "react-router-dom";

export async function loader() {
  return receptek.map((r) => ({
    id: r.id,
    nev: r.nev,
  }));
}

export default function ReceptekListPage({
  loaderData,
}: {
  loaderData: Array<{ id: string; nev: string }>;
}) {
  let navigate = useNavigate();
  let receptId = useParams();
  return (
    <div>
      <h1>Receptek listája</h1>
      <ul>
        {loaderData.map((recept) => (
          <li key={recept.id}>
            {recept.nev}
            <button
              onClick={() =>
                navigate(`/receptek/${recept.id}`)
              }
            >
              Részletek
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
