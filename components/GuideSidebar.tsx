"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function GuideSidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/guide/dashboard",
      icon: "📊",
    },
    {
      name: "My Teams",
      path: "/guide/teams",
      icon: "👥",
    },
    {
      name: "Reviews",
      path: "/guide/reviews",
      icon: "📝",
    },
    // {
    //   name: "Logbook",
    //   path: "/guide/logbook",
    //   icon: "📖",
    // },
  ];

  return (
    <div
      style={{
        width: "260px",
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
        borderRight: "1px solid #1e293b",
      }}
    >
      <h1
        style={{
          color: "#22d3ee",
          marginBottom: "40px",
        }}
      >
        MPMS
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "25px",
        }}
      >
        Guide Portal
      </p>

      {menuItems.map((item) => (
        <Link
          key={item.path}
          href={item.path}
          style={{
            display: "block",
            textDecoration: "none",
            color: "white",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            background:
              pathname === item.path
                ? "#1e293b"
                : "transparent",
          }}
        >
          {item.icon} {item.name}
        </Link>
      ))}
    </div>
  );
}