"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function PanelTeamsPage() {
  const [teams, setTeams] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const router = useRouter();

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams =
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
          error,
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

        if (error) {
          console.error(error);
          setLoading(false);
          return;
        }

        setTeams(
          projects || []
        );
      } catch (error) {
        console.error(error);
      }

      setLoading(false);
    };

  const conductReview = (
    team: any
  ) => {
    localStorage.setItem(
      "selectedReviewTeam",
      JSON.stringify(team)
    );

    router.push(
      "/panel/review"
    );
  };

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Loading Teams...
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
        My Teams
      </h1>

      {teams.length === 0 ? (
        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
          }}
        >
          No approved teams found
          for your section.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(350px,1fr))",
            gap: "20px",
          }}
        >
          {teams.map(
            (
              team: any,
              index: number
            ) => (
              <div
                key={index}
                style={{
                  background:
                    "#1e293b",
                  padding:
                    "25px",
                  borderRadius:
                    "14px",
                }}
              >
                <h2
                  style={{
                    color:
                      "#22d3ee",
                    marginBottom:
                      "10px",
                  }}
                >
                  {
                    team.team_id
                  }
                </h2>

                <h3
                  style={{
                    marginBottom:
                      "15px",
                  }}
                >
                  {
                    team.project_title
                  }
                </h3>

                <p>
                  <strong>
                    Domain:
                  </strong>{" "}
                  {team.domain}
                </p>

                <p>
                  <strong>
                    Section:
                  </strong>{" "}
                  {team.section}
                </p>

                <p>
                  <strong>
                    Status:
                  </strong>{" "}
                  {team.status}
                </p>

                <button
                  onClick={() =>
                    conductReview(
                      team
                    )
                  }
                  style={{
                    background:
                      "#16a34a",
                    color:
                      "white",
                    border:
                      "none",
                    padding:
                      "10px 18px",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                    marginTop:
                      "15px",
                    fontWeight:
                      "bold",
                  }}
                >
                  Conduct Review
                </button>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}