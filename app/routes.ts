import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("booth", "routes/booth.tsx"),
  route("circle-match", "routes/circle-match.tsx"),
] satisfies RouteConfig;
