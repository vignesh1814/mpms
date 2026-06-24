"use client";

import { useEffect, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import PageHeader from "@/components/PageHeader";
import { supabase } from "@/lib/supabase";

export default function AbstractReviewPage() {
  const [submissions, setSubmissions] =
    useState<any[]>([]);

  const [
    selectedSubmission,
    setSelectedSubmission,
  ] = useState<any>(null);

  useEffect(() => {
  loadAbstracts();
}, []);

const loadAbstracts = async () => {
  const { data, error } =
    await supabase
      .from("abstracts")
      .select("*")
      .order(
        "created_at",
        {
          ascending: false,
        }
      );

  if (error) {
    console.error(error);
    return;
  }

  setSubmissions(data || []);
};

  const updateStatus = async (
  id: number,
  status: string
) => {
  const { error } =
    await supabase
      .from("abstracts")
      .update({
        status,
      })
      .eq("id", id);

  if (error) {
    console.error(error);
    alert(JSON.stringify(error));
    return;
  }

  alert(
    `Abstract ${status}!`
  );

  loadAbstracts();
};

  return (
    <div>
      <PageHeader
        title="Abstract Management"
        subtitle="Review submissions, detect duplicates and approve projects."
      />

      {submissions.length ===
      0 ? (
        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
          }}
        >
          No Abstracts Submitted
          Yet
        </div>
      ) : (
        <>
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill,minmax(380px,1fr))",
              gap: "20px",
              marginBottom:
                "30px",
            }}
          >
            {submissions.map(
              (
                submission,
                index
              ) => (
                <div
                  key={index}
                  style={{
                    background:
                      "#1e293b",
                    borderRadius:
                      "16px",
                    padding:
                      "20px",
                    boxShadow:
                      "0px 4px 12px rgba(0,0,0,0.25)",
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
                      marginBottom:
                        "15px",
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        color:
                          "#22d3ee",
                      }}
                    >
                      {
                        submission.team_id
                      }
                    </h3>

                    <StatusBadge
                      status={
                        submission.status
                      }
                    />
                  </div>

                  <h2
                    style={{
                      fontSize:
                        "20px",
                      marginBottom:
                        "15px",
                    }}
                  >
                    {
                      submission.project_title

                    }
                  </h2>

                  <p>
                    📂 Domain:{" "}
                    {
                      submission.domain
                    }
                  </p>

                  <p>
                    🔍 Duplicate
                    Score:{" "}
                    {submission.duplicateScore ??
                      0}
                    %
                  </p>

                  <p>
                    👥 Similar Team:{" "}
                    {submission.similarTeam ??
                      "None"}
                  </p>

                  <button
  onClick={() =>
    setSelectedSubmission(
      selectedSubmission?.index ===
        index
        ? null
        : {
            index,
            data: submission,
          }
    )
  }
  style={{
    marginTop: "15px",
    background: "#0891b2",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "bold",
  }}
>
  {selectedSubmission?.index ===
  index
    ? "Hide Details"
    : "View Details"}
</button>
                </div>
              )
            )}
          </div>

          {selectedSubmission && (
            <div
              style={{
                background:
                  "#1e293b",
                padding: "25px",
                borderRadius:
                  "12px",
              }}
            >
              <h2>
                Team ID:{" "}
                {
                  selectedSubmission
                    .data.team_id
                }
              </h2>

              <p>
                <strong>
                  Project Title:
                </strong>{" "}
                {
                  selectedSubmission
                    .data
                    .project_title
                }
              </p>

              <p>
                <strong>
                  Domain:
                </strong>{" "}
                {
                  selectedSubmission
                    .data.domain
                }
              </p>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                <strong>
                  Problem Statement:
                </strong>
              </p>

             <p>
  {
    selectedSubmission
      .data
      .problem_statement
  }
</p>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                <strong>
                  Expected Outcomes:
                </strong>
              </p>

              <p>
                {
                  selectedSubmission
                    .data
                    .expected_outcomes
                }
              </p>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                <strong>
                  PDF:
                </strong>

                <a
                  href={
                    selectedSubmission
                      .data
                      .pdfData
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color:
                      "#22d3ee",
                    marginLeft:
                      "10px",
                  }}
                >
                  Open PDF
                </a>
              </p>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                <strong>
                  Duplicate
                  Score:
                </strong>{" "}
                {selectedSubmission
                  .data
                  .duplicateScore ??
                  0}
                %
              </p>

              <p
                style={{
                  marginTop:
                    "10px",
                }}
              >
                <strong>
                  Most Similar
                  Team:
                </strong>{" "}
                {selectedSubmission
                  .data
                  .similarTeam ??
                  "None"}
              </p>

              <p
                style={{
                  marginTop:
                    "15px",
                }}
              >
                <strong>
                  Status:
                </strong>{" "}
                <StatusBadge
                  status={
                    selectedSubmission
                      .data.status
                  }
                />
              </p>

              <div
                style={{
                  display:
                    "flex",
                  gap: "10px",
                  marginTop:
                    "20px",
                }}
              >
                <button
                  onClick={() =>
                    updateStatus(
                      selectedSubmission.data.id,
                      "Approved"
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
                      "10px 15px",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                  }}
                >
                  Approve
                </button>

                <button
                  onClick={() =>
                    updateStatus(
                      selectedSubmission.data.id,
                      "Rejected"
                    )
                  }
                  style={{
                    background:
                      "#dc2626",
                    color:
                      "white",
                    border:
                      "none",
                    padding:
                      "10px 15px",
                    borderRadius:
                      "8px",
                    cursor:
                      "pointer",
                  }}
                >
                  Reject
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}