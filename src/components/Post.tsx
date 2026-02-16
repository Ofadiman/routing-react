export type PostProps = {
  title: string;
  body: string;
};

export function Post(props: PostProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold capitalize">{props.title}</h2>
      <p className="mt-2 text-sm text-gray-700">{props.body}</p>
    </div>
  );
}
