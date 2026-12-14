import Image from "next/image";

export const dynamic = "force-dynamic";

async function fetchUser() {
  const response = await fetch(
    "https://6b1e2d417933f61bef1be06e.mockapi.io/user",
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error("error response");
  }

  return await response.json();
}

type User = {
  createdAt: string;
  name: string;
  avatar: string;
  id: string;
};

async function UserList() {
  const users: User[] = await fetchUser();

  return (
    <div>
      {users.map((user) => (
        <div key={user.id} className="flex flex-row items-center gap-3 p-4">
          <Image
            src={user.avatar}
            alt={user.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover bg-gray-100 shrink-0"
          />
          {user.name}
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  return (
    <div>
      Home
      {/* <Suspense fallback={<div>Loading...</div>}>
        <UserList />
      </Suspense> */}
      <UserList />
    </div>
  );
}
