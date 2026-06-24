"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function AuthTest() {
  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { session },
      } =
        await supabase.auth.getSession();

      console.log(
        "SESSION:",
        session
      );

      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      console.log(
        "USER:",
        user
      );
    };

    checkUser();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      Open Console (F12)
    </div>
  );
}