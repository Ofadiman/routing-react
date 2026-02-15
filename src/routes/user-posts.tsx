import type { Route } from "./+types/user-posts";

export function meta({ data }: Route.MetaArgs) {
  return [
    { title: `${data.user.name}'s Posts` },
    {
      name: "description",
      content: `A list of posts by ${data.user.name}.`,
    },
  ];
}

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

type User = {
  id: number;
  name: string;
};

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
  const [postsRes, userRes] = await Promise.all([
    fetch(`https://jsonplaceholder.typicode.com/posts?userId=${params.userId}`),
    fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
  ]);

  const posts: Post[] = await postsRes.json();
  const user: User = await userRes.json();

  return { posts, user };
}

export default function UserPosts({ loaderData }: Route.ComponentProps) {
  const { posts, user } = loaderData;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">{`${user.name}'s Posts`}</h1>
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
