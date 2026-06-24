"use client";

import { useEffect, useState } from "react";
import DashboardCard from "@/components/DashboardCard";
import PageHeader from "@/components/PageHeader";
import ProtectedRoute from "@/components/ProtectedRoute";
import { supabase } from "@/lib/supabase";

export default function CoordinatorDashboard() {
  const [students, setStudents] =
    useState(0);

  const [teams, setTeams] =
    useState(0);

  const [approved, setApproved] =
    useState(0);

  const [guides, setGuides] =
    useState(0);

  const [reviews, setReviews] =
    useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard =
    async () => {
      try {
        const {
          count: studentCount,
        } = await supabase
          .from("team_members")
          .select("*", {
            count: "exact",
            head: true,
          });

        setStudents(
          studentCount || 0
        );

        const {
          data: teamData,
        } = await supabase
          .from("team_members")
          .select("team_id");

        const uniqueTeams =
          new Set(
            teamData?.map(
              (team) =>
                team.team_id
            ) || []
          );

        setTeams(
          uniqueTeams.size
        );

        const {
          count: approvedCount,
        } = await supabase
          .from("abstracts")
          .select("*", {
            count: "exact",
            head: true,
          })
          .eq(
            "status",
            "Approved"
          );

        setApproved(
          approvedCount || 0
        );

        const {
          count: guideCount,
        } = await supabase
          .from(
            "guide_allocations"
          )
          .select("*", {
            count: "exact",
            head: true,
          });

        setGuides(
          guideCount || 0
        );

        const {
          count: reviewCount,
        } = await supabase
          .from("reviews")
          .select("*", {
            count: "exact",
            head: true,
          });

        setReviews(
          reviewCount || 0
        );
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <ProtectedRoute
      allowedRole="Coordinator"
    >
      <div>
        <PageHeader
          title="Coordinator Dashboard"
          subtitle="Manage teams, abstracts, guides and reviews."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(220px,1fr))",
            gap: "20px",
          }}
        >
          <DashboardCard
            title="Students"
            value={students}
            icon="👨‍🎓"
          />

          <DashboardCard
            title="Teams"
            value={teams}
            icon="👥"
          />

          <DashboardCard
            title="Approved Projects"
            value={approved}
            icon="✅"
          />

          <DashboardCard
            title="Guides Assigned"
            value={guides}
            icon="👨‍🏫"
          />

          <DashboardCard
            title="Reviews Completed"
            value={reviews}
            icon="📝"
          />
        </div>

        <div
          style={{
            marginTop: "40px",
            background:
              "#1e293b",
            padding: "25px",
            borderRadius:
              "16px",
          }}
        >
          <h2
            style={{
              marginBottom:
                "20px",
            }}
          >
            Recent Activity
          </h2>

          <div>
            ✅ Team Formation
            Active
          </div>

          <div>
            ✅ Abstract
            Submission Active
          </div>

          <div>
            ✅ Guide Allocation
            Active
          </div>

          <div>
            ✅ Review Monitoring
            Active
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}