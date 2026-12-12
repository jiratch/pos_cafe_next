"use client";

import { createClient } from "@/lib/supabase/client";
import { RefObject, useCallback, useState } from "react";

export type User = {
  id: number | string;
  fullname: string;
  email: string;
  attachment: string;
};

type UseUsersParams = {
  page: number;
  itemsPerPage: number;
  searchRef: RefObject<string>;
};

export function useUsers({ page, itemsPerPage, searchRef }: UseUsersParams) {
  const [users, setUsers] = useState<User[]>([]);
  const [numberOfUsers, setNumberOfUsers] = useState<number>(1);

  const fetchUsers = useCallback(async () => {
    const supabase = createClient();
    let query = supabase.from("Users").select("*", { count: "exact" });
    if (searchRef.current) {
      query = query.ilike("fullname", `%${searchRef.current}%`);
    }
    const from = (page - 1) * itemsPerPage;
    const to = from + (itemsPerPage - 1);
    const { data, error, count } = await query.range(from, to);
    if (!data || error) return;
    setUsers(data);
    setNumberOfUsers(count ?? 1);
  }, [page, itemsPerPage, searchRef]);


  return { users, numberOfUsers, fetchUsers };
}
