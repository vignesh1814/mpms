"use client";

import Sidebar from "@/components/sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function CoordinatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRole="Coordinator">
      <>
        <Sidebar />

        <div
          style={{
            marginLeft: "260px",
            minHeight: "100vh",
            background: "#0f172a",
            color: "white",
            padding: "30px",
          }}
        >
          {children}
        </div>
      </>
    </ProtectedRoute>
  );
}