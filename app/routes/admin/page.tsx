export async function loader() {
  // if the user doesnt have a toggle named admin true in their localstorage redirect to /admin/login
  if (typeof window !== "undefined") {
    const isAdmin = localStorage.getItem("admin");
    if (isAdmin !== "true") {
      window.location.href = "/admin/login";
    }
  }
}

export default function AdminPage() {
  return <h1>Admin oldal</h1>;
}
