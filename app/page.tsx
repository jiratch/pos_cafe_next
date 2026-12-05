"use client";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { createAccount, type CreateAccountState } from "./action/server_action";
import { useActionState, useEffect } from "react";
import { toast, Toaster } from "sonner";

const initialState: CreateAccountState = { status: "idle" };

export default function Home() {
  const [state, formAction, pending] = useActionState(
    createAccount,
    initialState,
  );

  useEffect(() => {
    if (state.status == "success" && state.message) {
      toast.success(state.message);
    } else if (state.status === "error" && state.message) {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <main className="min-h-screen flex flex-col items-center">
      <Card className="w-150 mt-24">
        <CardHeader>
          <CardTitle className="text-2xl font-bold mb-6">
            Create an account
          </CardTitle>

          <form action={formAction}>
            <div className="flex flex-col gap-3">
              <div className="flex flex-row items-center gap-6">
                <Label className="w-24 shrink-0" htmlFor="fullname">
                  Full Name
                </Label>
                <Input
                  className="flex-1 min-w-0"
                  name="fullname"
                  type="text"
                  placeholder="John Doe"
                  required
                  // value={email}
                  // onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-row items-center gap-6">
                <Label className="w-24 shrink-0" htmlFor="password">
                  Password
                </Label>
                <Input
                  className="flex-1 min-w-0"
                  name="password"
                  type="password"
                  placeholder="********"
                  required
                  // value={email}
                  // onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-row items-center gap-6">
                <Label className="w-24 shrink-0" htmlFor="email">
                  Email
                </Label>
                <Input
                  className="flex-1 min-w-0"
                  name="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  // value={email}
                  // onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="flex flex-row items-center gap-6">
                <Label className="w-24 shrink-0" htmlFor="attachment">
                  Email
                </Label>
                <Input
                  className="flex-1 min-w-0 file:bg-secondary file:text-secondary-foreground file:rounded-sm file:px-3 file:mr-3 file:cursor-pointer"
                  name="attachment"
                  type="file"
                  // value={email}
                  // onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full" disabled={pending}>
                Create account
              </Button>
            </div>
          </form>
        </CardHeader>
      </Card>
      <Toaster />
    </main>
  );
}
