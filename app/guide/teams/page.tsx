"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GuideTeamsPage() {
  const [teams, setTeams] =
    useState<any[]>([]);

  const [selectedTeam, setSelectedTeam] =
    useState<string | null>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      if (!user) {
        setLoading(false);
        return;
      }

      const { data: allocations } =
        await supabase
          .from("guide_allocations")
          .select("*")
          .eq(
            "guide_email",
      user.email
          );

      if (
        !allocations ||
        allocations.length === 0
      ) {
        setTeams([]);
        setLoading(false);
        return;
      }

      const teamData = [];

      for (const allocation of allocations) {
        const {
          data: abstract,
        } = await supabase
          .from("abstracts")
          .select("*")
          .eq(
            "team_id",
            allocation.team_id
          )
          .single();

        const {
          data: members,
        } = await supabase
          .from("team_members")
          .select("*")
          .eq(
            "team_id",
            allocation.team_id
          );

        teamData.push({
          teamId:
            allocation.team_id,
          abstract,
          members:
            members || [],
        });
      }

      setTeams(teamData);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  const totalTeams =
    teams.length;

  const totalMembers =
    teams.reduce(
      (sum, team) =>
        sum +
        team.members.length,
      0
    );

  if (loading) {
    return (
      <div
        style={{
          color: "white",
        }}
      >
        Loading Teams...
      </div>
    );
  }

  return (
    <div>
      <h1
        style={{
          fontSize: "42px",
          fontWeight: "bold",
          marginBottom: "30px",
        }}
      >
        My Teams
      </h1>

      {/* Stats */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>👥 Total Teams</h3>
          <h1>{totalTeams}</h1>
          <p>Assigned To You</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>🎓 Students</h3>
          <h1>{totalMembers}</h1>
          <p>Across All Teams</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "12px",
          }}
        >
          <h3>📄 Projects</h3>
          <h1>{totalTeams}</h1>
          <p>Active Projects</p>
        </div>
      </div>

      {teams.length === 0 ? (
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          No teams assigned.
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "25px",
          }}
        >
          {teams.map(
            (team) => (
              <div
                key={
                  team.teamId
                }
                style={{
                  background:
                    "#1e293b",
                  padding:
                    "25px",
                  borderRadius:
                    "16px",
                }}
              >
                {/* Header */}

                <div
                  style={{
                    display:
                      "flex",
                    justifyContent:
                      "space-between",
                    alignItems:
                      "center",
                    marginBottom:
                      "20px",
                  }}
                >
                  <div>
                    <h2>
                      {
                        team.teamId
                      }
                    </h2>

                    <h3>
                      {
                        team
                          .abstract
                          ?.project_title
                      }
                    </h3>
                  </div>

                  <span
                    style={{
                      background:
                        "#16a34a",
                      padding:
                        "8px 15px",
                      borderRadius:
                        "20px",
                    }}
                  >
                    Active
                  </span>
                </div>

                {/* Summary Cards */}

                <div
                  style={{
                    display:
                      "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit,minmax(180px,1fr))",
                    gap: "15px",
                    marginBottom:
                      "20px",
                  }}
                >
                  <div
                    style={{
                      background:
                        "#0f172a",
                      padding:
                        "15px",
                      borderRadius:
                        "10px",
                    }}
                  >
                    <small>
                      Members
                    </small>
                    <h3>
                      {
                        team
                          .members
                          .length
                      }
                    </h3>
                  </div>

                  <div
                    style={{
                      background:
                        "#0f172a",
                      padding:
                        "15px",
                      borderRadius:
                        "10px",
                    }}
                  >
                    <small>
                      Status
                    </small>
                    <h3>
                      Approved
                    </h3>
                  </div>

                  <div
                    style={{
                      background:
                        "#0f172a",
                      padding:
                        "15px",
                      borderRadius:
                        "10px",
                    }}
                  >
                    <small>
                      Domain
                    </small>
                    <h3>
                      {
                        team
                          .abstract
                          ?.domain
                      }
                    </h3>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setSelectedTeam(
                      selectedTeam ===
                        team.teamId
                        ? null
                        : team.teamId
                    )
                  }
                  style={{
                    background:
                      "#0891b2",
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
                    marginBottom:
                      "20px",
                  }}
                >
                  {selectedTeam ===
                  team.teamId
                    ? "Hide Details"
                    : "View Details"}
                </button>

                {selectedTeam ===
                  team.teamId && (
                  <div
                    style={{
                      display:
                        "grid",
                      gridTemplateColumns:
                        "350px 1fr",
                      gap: "30px",
                    }}
                  >
                    {/* Left Side */}

                    <div>
                      <h3>
                        Team Members
                      </h3>

                      <div
                        style={{
                          display:
                            "grid",
                          gap: "10px",
                        }}
                      >
                        {team.members.map(
                          (
                            member: any
                          ) => (
                            <div
                              key={
                                member.id
                              }
                              style={{
                                background:
                                  "#0f172a",
                                padding:
                                  "14px",
                                borderRadius:
                                  "10px",
                              }}
                            >
                              <div
                                style={{
                                  display:
                                    "flex",
                                  justifyContent:
                                    "space-between",
                                  alignItems:
                                    "center",
                                }}
                              >
                                <span>
                                  {
                                    member.student_name
                                  }
                                </span>

                                {member.is_leader && (
                                  <span
                                    style={{
                                      background:
                                        "#f59e0b",
                                      color:
                                        "black",
                                      padding:
                                        "4px 8px",
                                      borderRadius:
                                        "12px",
                                      fontSize:
                                        "12px",
                                      fontWeight:
                                        "bold",
                                    }}
                                  >
                                    Leader
                                  </span>
                                )}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>

                    {/* Right Side */}

                    <div>
                      <h3>
                        Problem
                        Statement
                      </h3>

                      <div
                        style={{
                          background:
                            "#0f172a",
                          padding:
                            "15px",
                          borderRadius:
                            "10px",
                          marginBottom:
                            "20px",
                          maxHeight:
                            "220px",
                          overflowY:
                            "auto",
                        }}
                      >
                        <p>
                          {
                            team
                              .abstract
                              ?.problem_statement
                          }
                        </p>
                      </div>

                      <h3>
                        Expected
                        Outcomes
                      </h3>

                      <div
                        style={{
                          background:
                            "#0f172a",
                          padding:
                            "15px",
                          borderRadius:
                            "10px",
                          maxHeight:
                            "220px",
                          overflowY:
                            "auto",
                        }}
                      >
                        <p>
                          {
                            team
                              .abstract
                              ?.expected_outcomes
                          }
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}