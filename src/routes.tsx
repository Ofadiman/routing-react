import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./layout.tsx", [
    index("routes/index.tsx"),
    route("/counter", "./routes/counter.tsx"),
    route("/users", "./routes/users.tsx"),
  ]),
] satisfies RouteConfig;
