import { Counter } from "../components/Counter/Counter";
import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Counter page" }];
}

export default function Home() {
  return <Counter initialCount={0} />;
}
