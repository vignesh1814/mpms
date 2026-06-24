"use client";

import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const signInWithGoogle =
    async () => {
      await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
         redirectTo:
`${window.location.origin}/auth/callback`,
        },
      });
    };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "#1e293b",
          borderRadius: "24px",
          padding: "50px 40px",
          textAlign: "center",
          color: "white",
          boxShadow:
            "0px 10px 30px rgba(0,0,0,0.4)",
          border:
            "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Logo */}

        <div
  style={{
    width: "90px",
    height: "90px",
    margin: "0 auto 20px",
    background: "#2563eb",
    borderRadius: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    fontWeight: "bold",
    fontSize: "22px",
    letterSpacing: "1px",
    boxShadow:
      "0px 6px 15px rgba(37,99,235,0.35)",
  }}
>
  MPMS
</div>

        {/* Heading */}

        <h1
          style={{
            fontSize: "42px",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          Welcome Back
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
            marginBottom: "40px",
          }}
        >
          Sign in to access the
          Major Project Management
          System.
        </p>

        {/* Google Button */}

        <button
          onClick={signInWithGoogle}
          style={{
            width: "100%",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "16px",
            fontSize: "18px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "12px",
            transition: "0.3s",
          }}
        >
          <span
            style={{
              fontSize: "22px",
            }}
          >
            G
          </span>

          Continue with Google
        </button>

        {/* Footer */}

      </div>
    </div>
  );
}