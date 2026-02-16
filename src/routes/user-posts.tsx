import { useQuery } from "@tanstack/react-query";
import { getPostsByUser, getUser } from "../api/jsonplaceholder";
import { Post } from "../components/Post";
import { Spinner } from "../components/Spinner";
import type { Route } from "./+types/user-posts";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Posts" }];
}

export default function UserPosts(props: Route.ComponentProps) {
  const {
    data: user,
    isPending: isUserPending,
    error: userError,
  } = useQuery({
    queryKey: ["user", props.params.userId],
    queryFn: () => getUser(props.params.userId),
  });

  const {
    data: posts,
    isPending: isPostsPending,
    error: postsError,
  } = useQuery({
    queryKey: ["posts", props.params.userId],
    queryFn: () => getPostsByUser(props.params.userId),
  });

  if (isUserPending || isPostsPending) return <Spinner />;
  if (userError || postsError) return <p>Error loading posts.</p>;

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4">
      <h1 className="text-2xl font-bold">{`${user.name}'s Posts`}</h1>
      <div className="flex flex-col gap-4">
        {posts.map((post) => (
          <Post key={post.id} title={post.title} body={post.body} />
        ))}
      </div>
    </div>
  );
}
