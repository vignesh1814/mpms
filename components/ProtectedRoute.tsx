"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function ProtectedRoute({
  allowedRole,
  children,
}: {
  allowedRole: string;
  children: React.ReactNode;
}) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    checkAccess();
  }, []);

  const checkAccess =
    async () => {
      try {
        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        if (!user) {
          router.push("/login");
          return;
        }

        const {
          data: userInfo,
        } = await supabase
          .from("users")
          .select("*")
          .eq(
            "email",
            user.email
          )
          .single();

        if (!userInfo) {
          router.push("/login");
          return;
        }

        if (
          userInfo.role !==
          allowedRole
        ) {
          switch (
            userInfo.role
          ) {
            case "Student":
              router.push(
                "/student/dashboard"
              );
              break;

            case "Guide":
              router.push(
                "/guide/dashboard"
              );
              break;

            case "Panel":
              router.push(
                "/panel/dashboard"
              );
              break;

            case "Coordinator":
              router.push(
                "/coordinator/dashboard"
              );
              break;

            default:
              router.push(
                "/login"
              );
          }

          return;
        }

        setLoading(false);
      } catch (error) {
        console.error(error);
        router.push("/login");
      }
    };

  if (loading) {
    return (
      <div
        style={{
          minHeight:
            "100vh",
          display: "flex",
          justifyContent:
            "center",
          alignItems:
            "center",
          color: "white",
          background:
            "#0f172a",
        }}
      >
        Loading...
      </div>
    );
  }

  return <>{children}</>;
}