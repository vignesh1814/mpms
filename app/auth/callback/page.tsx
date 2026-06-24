"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    checkRole();
  }, []);

  const checkRole = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    const { data, error } =
      await supabase
        .from("users")
        .select("role")
        .eq("email", user.email)
        .single();

    if (error || !data) {
      alert("User not found");
      router.push("/login");
      return;
    }

    const role = data.role;

    if (role === "Coordinator") {
      router.push(
        "/coordinator/dashboard"
      );
    }

    else if (
      role === "Student"
    ) {
      router.push(
        "/student/dashboard"
      );
    }

    else if (
      role === "Guide"
    ) {
      router.push(
        "/guide/dashboard"
      );
    }

    else if (
      role === "Panel"
    ) {
      router.push(
        "/panel/dashboard"
      );
    }

    else {
      alert("Invalid role");
      router.push("/login");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent:
          "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
      }}
    >
      Loading...
    </div>
  );
}