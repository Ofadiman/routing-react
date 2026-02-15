import { href, useNavigate } from "react-router";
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
  const navigate = useNavigate();

  const counterPageHref = href("/counter");

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p>Loader Data: {JSON.stringify(loaderData)}</p>
        <p>Action Data: {JSON.stringify(actionData)}</p>
        <p>Route Parameters: {JSON.stringify(params)}</p>
        <p>Matched Routes: {JSON.stringify(matches)}</p>
      </div>

      <hr />

      <div>
        <button
          className="cursor-pointer rounded-md border border-gray-300 bg-white px-4 py-2 transition-colors duration-150 focus:ring-2 focus:ring-gray-400 focus:ring-offset-1 focus:outline-none active:bg-gray-200"
          onClick={() => {
            navigate(counterPageHref);
          }}
        >
          {`Navigate to ${counterPageHref}`}
        </button>
      </div>
    </div>
  );
}
