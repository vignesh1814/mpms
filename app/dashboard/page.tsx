"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const checkRole = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const email = user.email;

      if (
        !email?.endsWith(
          "@vnrvjiet.in"
        )
      ) {
        alert(
          "Only VNRVJIET accounts are allowed."
        );

        await supabase.auth.signOut();

        router.push("/login");
        return;
      }

      const { data } =
        await supabase
          .from("users")
          .select("*")
          .eq("email", email)
          .single();

      if (!data) {
        alert(
          "User not registered."
        );

        await supabase.auth.signOut();

        router.push("/login");
        return;
      }

      switch (
        data.role
      ) {
        case "Coordinator":
          router.push(
            "/coordinator/dashboard"
          );
          break;

        case "Guide":
          router.push(
            "/faculty/dashboard"
          );
          break;

        case "Panel":
          router.push(
            "/panel/dashboard"
          );
          break;

        default:
          router.push(
            "/student/dashboard"
          );
      }
    };

    checkRole();
  }, [router]);

  return (
    <div>
      Loading...
    </div>
  );
}