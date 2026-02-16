import { useQuery } from "@tanstack/react-query";
import { href, Link } from "react-router";
import { getUsers } from "../api/jsonplaceholder";
import { Spinner } from "../components/Spinner";
import { UserDetails } from "../components/UserDetails";
import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Users" },
    {
      name: "description",
      content: "A list of users fetched from JSONPlaceholder.",
    },
  ];
}

export default function Home() {
  const {
    data: users,
    isPending,
    error,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  if (isPending) return <Spinner />;
  if (error) return <p>Error loading users.</p>;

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
            <UserDetails
              name={user.name}
              username={user.username}
              email={user.email}
              phone={user.phone}
              website={user.website}
              address={user.address}
              company={user.company}
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
