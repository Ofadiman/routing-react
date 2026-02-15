import type { Route } from "./+types/user-posts";

export function meta({ data }: Route.MetaArgs) {
  const userName = data?.userName ?? "User";
  return [{ title: `${userName}'s Posts` }];
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface User {
  id: number;
  name: string;
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const [postsRes, userRes] = await Promise.all([
    fetch(
      `https://jsonplaceholder.typicode.com/posts?userId=${params.userId}`,
    ),
    fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
  ]);

  const posts: Post[] = await postsRes.json();
  const user: User = await userRes.json();

  return { posts, userName: user.name };
}

export default function UserPosts({ loaderData }: Route.ComponentProps) {
  const { posts, userName } = loaderData;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">{userName}&apos;s Posts</h1>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <div
            key={post.id}
            className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm"
          >
            <h2 className="text-lg font-semibold capitalize">{post.title}</h2>
            <p className="mt-2 text-sm text-gray-700">{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
