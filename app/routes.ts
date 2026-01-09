import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("admin", "routes/admin/page.tsx", [
    route("login", "routes/admin/login.tsx"),
  ]),
  route("kereses", "routes/kereses/page.tsx"),
  route("receptek", "routes/receptek/list.tsx"),
  route(
    "receptek/:id",
    "routes/receptek/detail.tsx",
  ),
  route("*", "routes/error.tsx"),
] satisfies RouteConfig;
