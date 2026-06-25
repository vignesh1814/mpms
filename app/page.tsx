"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    const { data } = await supabase
      .from("users")
      .select("role")
      .eq("email", user.email)
      .single();

    if (!data) {
      router.replace("/login");
      return;
    }

    switch (data.role) {
      case "Student":
        router.replace("/student/dashboard");
        break;

      case "Guide":
        router.replace("/guide/dashboard");
        break;

      case "Panel":
        router.replace("/panel/dashboard");
        break;

      case "Coordinator":
        router.replace("/coordinator/dashboard");
        break;

      default:
        router.replace("/login");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
      }}
    >
      Loading...
    </div>
  );
}