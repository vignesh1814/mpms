"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PanelDashboard() {
  const [totalTeams, setTotalTeams] =
    useState(0);

  const [
    completedReviews,
    setCompletedReviews,
  ] = useState(0);

  const [
    pendingReviews,
    setPendingReviews,
  ] = useState(0);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard =
    async () => {
      try {
        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        if (!user) {
          setLoading(false);
          return;
        }

        const {
          data: userInfo,
        } = await supabase
          .from("users")
          .select("*")
          .eq(
            "email",
            user.email
          )
          .single();

        if (!userInfo) {
          setLoading(false);
          return;
        }

        const {
          data: projects,
        } = await supabase
          .from("abstracts")
          .select("*")
          .eq(
            "section",
            userInfo.section
          )
          .eq(
            "status",
            "Approved"
          );

        const teamsCount =
          projects?.length || 0;

        const {
          data: reviews,
        } = await supabase
          .from("reviews")
          .select("*")
          .eq(
            "panel_email",
            user.email
          );

        const reviewCount =
          reviews?.length || 0;

        setTotalTeams(
          teamsCount
        );

        setCompletedReviews(
          reviewCount
        );

        setPendingReviews(
          Math.max(
            teamsCount -
              reviewCount,
            0
          )
        );
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "#0f172a",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "40px",
          fontWeight: "bold",
          marginBottom:
            "30px",
        }}
      >
        Panel Dashboard
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom:
            "30px",
        }}
      >
        Manage project reviews
        and evaluate teams.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            background:
              "#1e293b",
            padding: "25px",
            borderRadius:
              "12px",
          }}
        >
          <h3>
            👥 Total Teams
          </h3>

          <h1
            style={{
              fontSize: "42px",
            }}
          >
            {totalTeams}
          </h1>

          <p>
            Approved teams in
            your section
          </p>
        </div>

        <div
          style={{
            background:
              "#1e293b",
            padding: "25px",
            borderRadius:
              "12px",
          }}
        >
          <h3>
            ✅ Completed
            Reviews
          </h3>

          <h1
            style={{
              fontSize: "42px",
            }}
          >
            {
              completedReviews
            }
          </h1>

          <p>
            Reviews submitted
          </p>
        </div>

        <div
          style={{
            background:
              "#1e293b",
            padding: "25px",
            borderRadius:
              "12px",
          }}
        >
          <h3>
            ⏳ Pending
            Reviews
          </h3>

          <h1
            style={{
              fontSize: "42px",
            }}
          >
            {pendingReviews}
          </h1>

          <p>
            Reviews remaining
          </p>
        </div>
      </div>
    </div>
  );
}