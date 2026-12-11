import { AuthButton } from "@/components/auth-button";
import UserManagement from "@/components/user-management";
import React, { Suspense } from "react";

export default function User() {
  return (
    <div className="flex-1 w-full flex flex-col gap-20 items-center">
      <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
        <div className="w-full max-w-4xl flex justify-between items-center p-3 text-sm">
          <Suspense fallback={<div />}>
            <AuthButton />
          </Suspense>
        </div>
      </nav>

      <UserManagement />
    </div>
  );
}
