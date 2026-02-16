import ky from "ky";

const client = ky.create({
  prefixUrl: "https://jsonplaceholder.typicode.com",
});

export type User = {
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
};

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export async function getUsers() {
  return client.get("users").json<User[]>();
}

export async function getUser(userId: string) {
  return client.get(`users/${userId}`).json<User>();
}

export async function getPostsByUser(userId: string) {
  return client.get("posts", { searchParams: { userId } }).json<Post[]>();
}
