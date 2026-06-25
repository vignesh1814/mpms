"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    handleCallback();
  }, []);

  const handleCallback = async () => {
    // Exchange OAuth code for a session
    await supabase.auth.exchangeCodeForSession(window.location.href);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.replace("/login");
      return;
    }

    const { data, error } = await supabase
      .from("users")
      .select("role")
      .eq("email", user.email)
      .single();

    if (error || !data) {
      alert("User not found");
      router.replace("/login");
      return;
    }

    switch (data.role) {
      case "Coordinator":
        router.replace("/coordinator/dashboard");
        break;

      case "Student":
        router.replace("/student/dashboard");
        break;

      case "Guide":
        router.replace("/guide/dashboard");
        break;

      case "Panel":
        router.replace("/panel/dashboard");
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