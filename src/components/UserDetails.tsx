import type { User } from "../api/jsonplaceholder";

type UserDetailsProps = {
  user: User;
};

export function UserDetails({ user }: UserDetailsProps) {
  return (
    <>
      <h2 className="text-lg font-semibold">{user.name}</h2>
      <p className="text-sm text-gray-500">{`@${user.username}`}</p>
      <div className="mt-3 flex flex-col gap-1 text-sm text-gray-700">
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.website}</p>
        <p>
          {`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}
        </p>
        <p className="italic">{user.company.name}</p>
      </div>
    </>
  );
}
