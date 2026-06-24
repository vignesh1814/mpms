"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname =
    usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      icon: "📊",
      path:
        "/panel/dashboard",
    },
    {
      name: "My Teams",
      icon: "👥",
      path:
        "/panel/teams",
    },
    {
      name: "Conduct Review",
      icon: "📝",
      path:
        "/panel/review",
    },
    {
      name: "Review History",
      icon: "📜",
      path:
        "/panel/history",
    },
  ];

  return (
    <ProtectedRoute allowedRole="Panel">
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          background:
            "#0f172a",
        }}
      >
        {/* Sidebar */}

        <div
          style={{
            width: "280px",
            background:
              "#111827",
            color: "white",
            padding: "20px",
          }}
        >
          <h1
            style={{
              fontSize: "32px",
              marginBottom:
                "10px",
            }}
          >
            MPMS
          </h1>

          <p
            style={{
              color:
                "#94a3b8",
              marginBottom:
                "30px",
            }}
          >
            Panel Portal
          </p>

          {menuItems.map(
            (item) => (
              <Link
                key={item.path}
                href={item.path}
                style={{
                  display:
                    "block",
                  textDecoration:
                    "none",
                  color:
                    "white",
                  padding:
                    "14px 16px",
                  marginBottom:
                    "10px",
                  borderRadius:
                    "10px",
                  background:
                    pathname ===
                    item.path
                      ? "#1e293b"
                      : "transparent",
                }}
              >
                {item.icon}{" "}
                {item.name}
              </Link>
            )
          )}
        </div>

        {/* Main Content */}

        <div
          style={{
            flex: 1,
            padding: "30px",
          }}
        >
          {children}
        </div>
      </div>
    </ProtectedRoute>
  );
}