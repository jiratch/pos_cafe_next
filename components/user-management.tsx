"use client";

import { createClient } from "@/lib/supabase/client";
import React, { useCallback, useEffect, useRef, useState } from "react";

type User = {
  id: number | string;
  fullname: string;
  email: string;
  attachment: string;
};

export default function UserManagement() {
  const itemsPerPage = 3;

  const searchValue = useRef("");

  const [users, setUsers] = useState<User[]>([]);
  const [page, setPage] = useState(1);
  const [numberOfUsers, setNumberOfUsers] = useState<number>(1);

  const fetchUsers = useCallback(async () => {
    const supabase = createClient();
    let query = supabase.from("Users").select("*", { count: "exact" });
    if (searchValue) {
      query = query.ilike("fullname", `%${searchValue}%`);
    }
    const from = (page - 1) * itemsPerPage;
    const to = from + (itemsPerPage - 1);
    const { data, error, count } = await query.range(from, to);
    if (!data || error) return;
    setUsers(data);
    setNumberOfUsers(count ?? 1);
  }, [page]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    searchValue.current = event.target.value;
  };

  const searchUser = () => {
    setPage(1);
    fetchUsers();
  };

  return (
    <div className="animate-in flex-1 flex flex-col gap-20  px-3 w-full px-40">
      <div className="flex gap-2 items-center">
        <input
          className="rounded-md px-4 py-2 bg-inherit border w-full"
          type="text"
          onChange={handleSearchChange}
        />
        <button onClick={searchUser}>Search</button>
      </div>
      {numberOfUsers > 0 ? (
        <main className="flex-1 flex flex-col gap-6">
          <table className="table-auto border-collapse border border-gray-200 w-full">
            <thead>
              <tr>
                <th className="border border-gray-200 px-4 py-2">ID</th>
                <th className="border border-gray-200 px-4 py-2">Full Name</th>
                <th className="border border-gray-200 px-4 py-2">Email</th>
                <th className="border border-gray-200 px-4 py-2">Attachment</th>
              </tr>
            </thead>
            <tbody>
              {users?.map((user: User) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.fullname}</td>
                  <td>{user.email}</td>
                  <td>
                    <a href={user.attachment}>Download file</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="px-5 py-5 flex flex-col xs:flex-row items-center xs:justify-between">
            <span className="text-xs xs:text-sm ">
              Page {page}/{Math.ceil(numberOfUsers / itemsPerPage)}
            </span>
            <div className="inline-flex mt-2 xs:mt-0">
              {page > 1 ? (
                <button
                  onClick={() => setPage(page - 1)}
                  className="text-sm leading-none border border-solid font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1"
                  type="button"
                >
                  Previous
                </button>
              ) : (
                ""
              )}
              {page < numberOfUsers / itemsPerPage ? (
                <button
                  onClick={() => setPage(page + 1)}
                  className="text-sm leading-none border border-solid font-bold uppercase px-3 py-1 rounded outline-none focus:outline-none mr-1 mb-1"
                  type="button"
                >
                  Next
                </button>
              ) : (
                ""
              )}
            </div>
          </div>
        </main>
      ) : (
        <div className="flex flex-col items-center">user not found</div>
      )}
    </div>
  );
}
