"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Dashboard",
      icon: "📊",
      href:
        "/coordinator/dashboard",
    },
    {
      name: "Teams",
      icon: "👥",
      href:
        "/coordinator/teams",
    },
    {
      name: "Abstracts",
      icon: "📄",
      href:
        "/coordinator/abstracts",
    },
    {
      name: "Guides",
      icon: "👨‍🏫",
      href:
        "/coordinator/guides",
    },
    {
      name: "Reviews",
      icon: "📝",
      href:
        "/coordinator/reviews",
    },
  ];

  return (
    <div
      style={{
        width: "260px",
        height: "100vh",
        background:
          "#111827",
        color: "white",
        padding: "24px",
        position: "fixed",
        left: 0,
        top: 0,
        borderRight:
          "1px solid #1f2937",
      }}
    >
      <div
        style={{
          marginBottom:
            "35px",
        }}
      >
        <h1
          style={{
            color: "#22d3ee",
            marginBottom:
              "5px",
          }}
        >
          MPMS
        </h1>

        <div
          style={{
            color: "#94a3b8",
            fontSize:
              "13px",
            lineHeight:
              "18px",
          }}
        >
          Major Project
          <br />
          Management System
        </div>
      </div>

      <div
        style={{
          borderTop:
            "1px solid #1f2937",
          marginBottom:
            "15px",
        }}
      />

      {menuItems.map(
        (item) => (
          <Link
            key={item.name}
            href={item.href}
            style={{
              display: "flex",
              alignItems:
                "center",
              gap: "12px",
              padding:
                "12px 15px",
              marginBottom:
                "8px",
              borderRadius:
                "10px",
              textDecoration:
                "none",
              color:
                pathname ===
                item.href
                  ? "#22d3ee"
                  : "white",
              background:
                pathname ===
                item.href
                  ? "#1e293b"
                  : "transparent",
              fontWeight:
                pathname ===
                item.href
                  ? "bold"
                  : "normal",
            }}
          >
            <span>
              {item.icon}
            </span>

            <span>
              {item.name}
            </span>
          </Link>
        )
      )}

      <div
        style={{
          borderTop:
            "1px solid #1f2937",
          marginTop: "25px",
          paddingTop:
            "20px",
          color: "#94a3b8",
          fontSize:
            "13px",
        }}
      >
        Coordinator Portal
      </div>
    </div>
  );
}