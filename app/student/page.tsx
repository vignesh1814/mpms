"use client";

import { useEffect, useState } from "react";

export default function StudentPage() {
  const [generatedTeams, setGeneratedTeams] =
    useState<any[][]>([]);

  const [manualTeams, setManualTeams] =
    useState<any[]>([]);

  useEffect(() => {
    const storedData =
      localStorage.getItem("publishedTeams");

    if (storedData) {
      const parsedData =
        JSON.parse(storedData);

      setGeneratedTeams(
        parsedData.generatedTeams || []
      );

      setManualTeams(
        parsedData.manualTeams || []
      );
    }
  }, []);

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
          marginBottom: "20px",
        }}
      >
        Student Dashboard
      </h1>

      {generatedTeams.length === 0 &&
      manualTeams.length === 0 ? (
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h2>
            Teams are not assigned yet.
          </h2>

          <p>
            Please wait for the
            coordinator to publish
            teams.
          </p>
        </div>
      ) : (
        <>
          <h2
            style={{
              color: "#22d3ee",
              marginBottom: "20px",
            }}
          >
            Teams Published Successfully
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit,minmax(300px,1fr))",
              gap: "20px",
            }}
          >
            {/* Generated Teams */}

            {generatedTeams.map(
              (team, index) => (
                <div
                  key={`generated-${index}`}
                  style={{
                    background: "#1e293b",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3
                    style={{
                      color: "#22d3ee",
                      marginBottom: "10px",
                    }}
                  >
                    Team {index + 1}
                  </h3>

                  <p>
                    Members: {team.length}
                  </p>

                  <hr />

                  {team.map(
                    (
                      student: any,
                      i: number
                    ) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          marginTop: "10px",
                        }}
                      >
                        <span>
                          {
                            student[
                              "Student Name"
                            ]
                          }
                        </span>

                        <span>
                          {student.CGPA}
                        </span>
                      </div>
                    )
                  )}
                </div>
              )
            )}

            {/* Manual Teams */}

            {manualTeams.map(
              (
                team: any,
                index: number
              ) => (
                <div
                  key={`manual-${index}`}
                  style={{
                    background: "#1e293b",
                    padding: "20px",
                    borderRadius: "12px",
                  }}
                >
                  <h3
                    style={{
                      color: "#22d3ee",
                      marginBottom: "10px",
                    }}
                  >
                    Team {generatedTeams.length + index + 1}
                  </h3>

                  <p>
                    Members:
                    {" "}
                    {team.members?.length || 0}
                  </p>

                  <hr />

                  {team.members?.map(
                    (
                      member: any,
                      i: number
                    ) => (
                      <div
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent:
                            "space-between",
                          marginTop: "10px",
                        }}
                      >
                        <span>
                          {member.name}
                        </span>

                        <span>
                          {member.cgpa}
                        </span>
                      </div>
                    )
                  )}
                </div>
              )
            )}
          </div>
        </>
      )}
    </div>
  );
}