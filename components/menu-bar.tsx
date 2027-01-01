"use client";
import Tag from "./tag";
import { InputBase } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useProductStore } from "@/app/store/products-store";
import CancelIcon from "@mui/icons-material/Cancel";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
export default function MenuBar() {
  const { onSearch } = useProductStore();
  const [searchTerm, setSearchTerm] = useState("");

  const router = useRouter();

  const logout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  };

  return (
    <>
      <div className="sticky top-0 w-full bg-[#4F7A35] h-16 flex flex-row items-center justify-between px-8">
        <div className="flex flex-row items-center gap-4">
          <div className="font-semibold text-white/80">Matsuri Café</div>
          <Tag label="สาขาเมืองทองธานี" color="#FDF1CC" textColor="#6F4A32" />
        </div>
        <div className="flex flex-row items-center gap-4">
          <div className="w-96 flex flex-row items-center gap-2 rounded-full bg-white/10 px-4 py-1.5">
            <SearchIcon className="text-white/60" fontSize="small" />
            <InputBase
              value={searchTerm}
              className="text-white text-sm w-80"
              placeholder="ค้นหา..."
              sx={{
                color: "white",
                "& input::placeholder": { color: "rgba(255,255,255,0.6)" },
              }}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                onSearch(e.target.value);
              }}
            />

            <button
              onClick={() => {
                setSearchTerm("");
                onSearch("");
              }}
            >
              {searchTerm && (
                <CancelIcon className="text-white/60" fontSize="small" />
              )}
            </button>
          </div>
          <button
            onClick={logout}
            className="font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}
