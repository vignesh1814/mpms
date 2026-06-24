"use client";

import StudentSidebar
from "@/components/StudentSidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRole="Student">
      <>
        <StudentSidebar />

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