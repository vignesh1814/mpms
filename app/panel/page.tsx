"use client";

import { useEffect, useState } from "react";

export default function PanelDashboard() {
  const [teamId, setTeamId] =
    useState("");

  const [teamOptions, setTeamOptions] =
    useState<string[]>([]);

  const [reviewType, setReviewType] =
    useState("");

  const [marks, setMarks] =
    useState("");

  const [remarks, setRemarks] =
    useState("");

  const reviewTypes = [
    "Abstract Review",
    "Literature Review",
    "System Review",
    "Implementation Review",
  ];

  useEffect(() => {
    const submissions =
      JSON.parse(
        localStorage.getItem(
          "abstractSubmissions"
        ) || "[]"
      );

    const approvedTeams =
      submissions
        .filter(
          (item: any) =>
            item.status ===
            "Approved"
        )
        .map(
          (item: any) =>
            item.teamId
        );

    setTeamOptions(
      approvedTeams
    );
  }, []);

  const submitReview = () => {
    if (
      !teamId ||
      !reviewType ||
      !marks
    ) {
      alert(
        "Please fill all required fields."
      );
      return;
    }

    const existingReviews =
      JSON.parse(
        localStorage.getItem(
          "reviewEvaluations"
        ) || "[]"
      );

    const reviewData = {
      teamId,
      reviewType,
      marks,
      remarks,
      submittedOn:
        new Date().toLocaleString(),
    };

    existingReviews.push(
      reviewData
    );

    localStorage.setItem(
      "reviewEvaluations",
      JSON.stringify(
        existingReviews
      )
    );

    alert(
      "Review Submitted Successfully!"
    );

    setTeamId("");
    setReviewType("");
    setMarks("");
    setRemarks("");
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
        Panel Dashboard
      </h1>

      <div
        style={{
          maxWidth: "700px",
          display: "flex",
          flexDirection:
            "column",
          gap: "15px",
        }}
      >
        <select
          value={teamId}
          onChange={(e) =>
            setTeamId(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "8px",
            color: "black",
          }}
        >
          <option value="">
            Select Team
          </option>

          {teamOptions.map(
            (team) => (
              <option
                key={team}
                value={team}
              >
                {team}
              </option>
            )
          )}
        </select>

        <select
          value={reviewType}
          onChange={(e) =>
            setReviewType(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "8px",
            color: "black",
          }}
        >
          <option value="">
            Select Review
          </option>

          {reviewTypes.map(
            (review) => (
              <option
                key={review}
                value={review}
              >
                {review}
              </option>
            )
          )}
        </select>

        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={(e) =>
            setMarks(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <textarea
          placeholder="Remarks"
          value={remarks}
          onChange={(e) =>
            setRemarks(
              e.target.value
            )
          }
          rows={5}
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <button
          onClick={
            submitReview
          }
          style={{
            background:
              "#16a34a",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius:
              "8px",
            cursor:
              "pointer",
            fontWeight:
              "bold",
          }}
        >
          Submit Review
        </button>
      </div>
    </div>
  );
}