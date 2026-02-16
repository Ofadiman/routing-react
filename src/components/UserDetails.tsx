export type UserDetailsProps = {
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
};

export function UserDetails(props: UserDetailsProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold">{props.name}</h2>
      <p className="text-sm text-gray-500">{`@${props.username}`}</p>
      <div className="mt-3 flex flex-col gap-1 text-sm text-gray-700">
        <p>{props.email}</p>
        <p>{props.phone}</p>
        <p>{props.website}</p>
        <p>
          {`${props.address.street}, ${props.address.suite}, ${props.address.city} ${props.address.zipcode}`}
        </p>
        <p className="italic">{props.company.name}</p>
      </div>
    </div>
  );
}
