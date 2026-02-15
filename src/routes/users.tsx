import { href, Link } from "react-router";
import type { Route } from "./+types/users";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Users" },
    {
      name: "description",
      content: "A list of users fetched from JSONPlaceholder.",
    },
  ];
}

export async function clientLoader(_clientLoaderArgs: Route.ClientLoaderArgs) {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users: User[] = await res.json();
  return { users };
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
  };
}

export default function Users({ loaderData }: Route.ComponentProps) {
  const { users } = loaderData;

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Users</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <Link
            key={user.id}
            to={href("/users/:userId/posts", { userId: String(user.id) })}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:bg-gray-50"
          >
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-sm text-gray-500">@{user.username}</p>
            <div className="mt-3 flex flex-col gap-1 text-sm text-gray-700">
              <p>{user.email}</p>
              <p>{user.phone}</p>
              <p>{user.website}</p>
              <p>
                {user.address.street}, {user.address.suite},{" "}
                {user.address.city} {user.address.zipcode}
              </p>
              <p className="italic">{user.company.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
