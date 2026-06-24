"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GuideDashboard() {
  const [assignedTeams, setAssignedTeams] =
    useState(0);

  const [completedReviews, setCompletedReviews] =
    useState(0);

  const [pendingReviews, setPendingReviews] =
    useState(0);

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

        if (!user) return;

        const {
          data: allocations,
        } = await supabase
          .from("guide_allocations")
          .select("*")
          .eq(
            "guide_email",
            user.email
          );

        const totalTeams =
          allocations?.length || 0;

        setAssignedTeams(
          totalTeams
        );

        if (
          !allocations ||
          allocations.length === 0
        ) {
          return;
        }

        const teamIds =
          allocations.map(
            (a) => a.team_id
          );

        const {
          data: reviews,
        } = await supabase
          .from("reviews")
          .select("*");

        const reviewedTeams =
          new Set(
            reviews
              ?.filter((r) =>
                teamIds.includes(
                  r.team_id
                )
              )
              .map(
                (r) =>
                  r.team_id
              )
          );

        const completed =
          reviewedTeams.size;

        setCompletedReviews(
          completed
        );

        setPendingReviews(
          totalTeams -
            completed
        );
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "25px",
        }}
      >
        Guide Dashboard
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "30px",
        }}
      >
        Welcome to the Guide Portal.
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
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>👥 Assigned Teams</h3>

          <p
            style={{
              fontSize: "28px",
              fontWeight: "bold",
            }}
          >
            {assignedTeams}
          </p>

          <p>
            Teams currently assigned
            to you.
          </p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>📝 Pending Reviews</h3>

          <p
            style={{
              fontSize: "28px",
              fontWeight: "bold",
            }}
          >
            {pendingReviews}
          </p>

          <p>
            Reviews waiting for
            evaluation.
          </p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>✅ Completed Reviews</h3>

          <p
            style={{
              fontSize: "28px",
              fontWeight: "bold",
            }}
          >
            {completedReviews}
          </p>

          <p>
            Reviews completed so far.
          </p>
        </div>
      </div>
    </div>
  );
}