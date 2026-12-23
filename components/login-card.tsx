"use client";

import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import InputBox from "./input-box";
import Tag from "./tag";
import { toast, Toaster } from "sonner";
import Image from "next/image";
import InputBase from "@mui/material/InputBase";
import { KeyIcon, KeyRoundIcon, LockIcon, LogInIcon, MailIcon } from "lucide-react";

export function LoginForm({
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        throw error;
      }
      // Update this route to redirect to an authenticated route. The user already has an active session.
      toast.success("login successfully");
      router.push("/");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
    }
  };

  useEffect(() => {
    if (error) {
      toast.error(error);
      setEmail("");
      setPassword("");
    }
  }, [error]);

  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-6",
        className,
      )}
      {...props}
    >
      <Card className="w-[920px] h-[680px] rounded-xl flex flex-row overflow-hidden border-0 shadow-2xl">
        <div className="w-1/2 bg-gradient-to-br from-black/35 via-black/10 via-60% to-transparent bg-[#4F7A35] pt-16">
          <CardHeader className="p-0">
            <CardTitle className="pl-14 text-[44px] font-bold text-white">
              Matsuri Café
            </CardTitle>
          </CardHeader>
          <CardDescription className="pl-14 text-2xl text-yellow-300">
            Specialty matcha & coffee
          </CardDescription>
          <div className="pt-6 flex flex-row items-center justify-center w-full">
            <Image
              src="/assets/matcha-bowl-matsuri.svg"
              alt="Logo"
              width={400}
              height={400}
            />
          </div>

          <div className="pl-14 mt-[40px]  text-[48px] font-bold text-white ">
            16 : 00
          </div>
          <div className="pl-14 text-sm text-yellow-300">
            วันศุกร์ที่ 19 ธันวาคม 2569
          </div>
        </div>
        <div className="w-1/2 bg-gradient-to-tl from-black/20 via-black/5 via-40% to-transparent bg-white">
          <div className="flex flex-col mx-8">
            <div className="text-[#6F4A32] text-2xl mt-8 mb-4">เข้าสู่ระบบ</div>
            <Tag label="สาขาเมืองทองธานี" color="#FDF1CC" textColor="#6F4A32" />
            <form onSubmit={handleLogin}>
              <div className="flex flex-col mt-4">
                <div className="text-[#6F4A32]">E-mail</div>

                <div className="mt flex flex-row items-center gap-2 rounded-full bg-[#F6D77A] px-4 py-1.5">
                  <MailIcon
                    className="text-[#6F4A32] opacity-60"
                    fontSize="small"
                  />
                  <InputBase
                    id="email"
                    type="email"
                    placeholder="myemail@example.com"
                    className="text-[#6F4A32] text-sm w-80"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    sx={{
                      color: "#6F4A32",
                      "& input::placeholder": {
                        color: "rgba(111,74,50,0.5)",
                      },
                      "& input:-webkit-autofill": {
                        WebkitBoxShadow: "0 0 0 1000px #F6D77A inset",
                        WebkitTextFillColor: "#6F4A32",
                        transition: "background-color 9999s ease-in-out 0s",
                      },
                    }}
                  />
                </div>
              </div>
              <div className="flex flex-col mt-4">
                <div className="text-[#6F4A32]">รหัสผ่าน</div>
                <div className="mt flex flex-row items-center gap-2 rounded-full bg-[#F6D77A] px-4 py-1.5">
                  <KeyRoundIcon
                    className="text-[#6F4A32] opacity-60"
                    fontSize="small"
                  />
                  <InputBase
                    id="password"
                    type="password"
                    required
                    className="text-[#6F4A32] text-sm w-80"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    sx={{
                      color: "#6F4A32",
                      "& input::placeholder": {
                        color: "rgba(111,74,50,0.5)",
                      },
                      "& input:-webkit-autofill": {
                        WebkitBoxShadow: "0 0 0 1000px #F6D77A inset",
                        WebkitTextFillColor: "#6F4A32",
                        transition: "background-color 9999s ease-in-out 0s",
                      },
                    }}
                  />
                </div>
              </div>
              <Button
                type="submit"
                className="shadow-lg text-base mt-8 w-full bg-[#6F4A32] hover:bg-[#8B6347] rounded-[12px] text-white h-[44px]"
              >
                เข้าสู่ระบบ
              </Button>
            </form>

            <div className="pt-8 flex flex-row items-center justify-center w-full">
              <Image
                src="/assets/drip-cafe.svg"
                alt="Logo"
                width={280}
                height={280}
              />
            </div>
          </div>
        </div>
      </Card>
      <Toaster
        toastOptions={{
          classNames: {
            success: "!bg-[#4F7A35]",
            error: "!bg-red-600 !border-red-400",
          },
        }}
      />
    </div>
  );
}
