import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home" },
    {
      name: "description",
      content:
        "This is a homepage that demonstrates the functionality of React Router.",
    },
  ];
}

export async function clientLoader(_clientLoaderArgs: Route.ClientLoaderArgs) {
  await new Promise((res) => setTimeout(res, 1000));
  const res = await fetch(`https://jsonplaceholder.typicode.com/users/1`);
  const product = await res.json();
  return product;
}

export default function Home({
  loaderData,
  actionData,
  params,
  matches,
}: Route.ComponentProps) {
  return (
    <div>
      <p>Loader Data: {JSON.stringify(loaderData)}</p>
      <p>Action Data: {JSON.stringify(actionData)}</p>
      <p>Route Parameters: {JSON.stringify(params)}</p>
      <p>Matched Routes: {JSON.stringify(matches)}</p>
    </div>
  );
}
