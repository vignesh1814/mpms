"use client";

import GuideSidebar from "@/components/GuideSidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function GuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRole="Guide">
      <div
        style={{
          display: "flex",
        }}
      >
        <GuideSidebar />

        <main
          style={{
            flex: 1,
            padding: "30px",
            background: "#020617",
            color: "white",
            minHeight: "100vh",
          }}
        >
          {children}
        </main>
      </div>
    </ProtectedRoute>
  );
}