"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function AbstractSubmissionPage() {

  const [projectTitle, setProjectTitle] =
    useState("");

  const [domain, setDomain] =
    useState("");

  const [
    problemStatement,
    setProblemStatement,
  ] = useState("");

  const [
    expectedOutcomes,
    setExpectedOutcomes,
  ] = useState("");

  const [pdfFile, setPdfFile] =
    useState<File | null>(null);


const calculateSimilarity = (
  text1: string,
  text2: string
) => {
  const words1 = new Set(
    text1
      .toLowerCase()
      .split(/\W+/)
      .filter(Boolean)
  );

  const words2 = new Set(
    text2
      .toLowerCase()
      .split(/\W+/)
      .filter(Boolean)
  );

  const intersection =
    [...words1].filter((word) =>
      words2.has(word)
    );

  const union = new Set([
    ...words1,
    ...words2,
  ]);

  return Math.round(
    (intersection.length /
      union.size) *
      100
  );
};

  const handleSubmit = async () => {

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    alert("Please login");
    return;
  }

  const email = user.email;
  const { data: memberInfo } =
  await supabase
    .from("team_members")
    .select("team_id")
    .eq("student_email", email)
    .single();

if (!memberInfo) {
  alert("Team not found");
  return;
}

const teamId =
  memberInfo.team_id;

  const { data: userInfo } =
    await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .single();

  if (!userInfo) {
    alert("User not found");
    return;
  }

  const {
    data: existingAbstracts,
  } = await supabase
    .from("abstracts")
    .select("*");

  const currentText =
    `${projectTitle}
     ${problemStatement}
     ${expectedOutcomes}`;

  let highestSimilarity = 0;
  let similarTeam = "None";

  existingAbstracts?.forEach(
    (submission: any) => {
      const existingText =
        `${submission.project_title}
         ${submission.problem_statement}
         ${submission.expected_outcomes}`;

      const similarity =
        calculateSimilarity(
          currentText,
          existingText
        );

      if (
        similarity >
        highestSimilarity
      ) {
        highestSimilarity =
          similarity;

        similarTeam =
          submission.team_id;
      }
    }
  );

  const { error } =
    await supabase
      .from("abstracts")
      .insert([
        {
          team_id: teamId,
          project_title:
            projectTitle,
          domain,
          problem_statement:
            problemStatement,
          expected_outcomes:
            expectedOutcomes,

          status: "Pending",

          department:
            userInfo.department,

          section:
            userInfo.section,

          submitted_by:
            email,

          created_at:
            new Date(),

          pdf_url: null,
        },
      ]);

  if (error) {
  console.error(error);

  alert(
    JSON.stringify(error)
  );

  return;
}

  alert(
    `Abstract Submitted Successfully!

Duplicate Score: ${highestSimilarity}%

Most Similar Team: ${similarTeam}`
  );

  setProjectTitle("");
  setDomain("");
  setProblemStatement("");
  setExpectedOutcomes("");
  setPdfFile(null);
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
        Abstract Submission
      </h1>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          maxWidth: "900px",
        }}
      >
        <input
          type="text"
          placeholder="Project Title"
          value={projectTitle}
          onChange={(e) =>
            setProjectTitle(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <input
          type="text"
          placeholder="Domain"
          value={domain}
          onChange={(e) =>
            setDomain(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <textarea
          placeholder="Problem Statement"
          value={
            problemStatement
          }
          onChange={(e) =>
            setProblemStatement(
              e.target.value
            )
          }
          rows={6}
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <textarea
          placeholder="Expected Outcomes"
          value={
            expectedOutcomes
          }
          onChange={(e) =>
            setExpectedOutcomes(
              e.target.value
            )
          }
          rows={6}
          style={{
            padding: "12px",
            borderRadius: "8px",
          }}
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setPdfFile(
              e.target.files?.[0] ||
                null
            )
          }
        />

        <button
          onClick={
            handleSubmit
          }
          style={{
            background:
              "#0891b2",
            color: "white",
            border: "none",
            padding: "12px",
            borderRadius:
              "8px",
            cursor: "pointer",
            fontWeight:
              "bold",
          }}
        >
          Submit Abstract
        </button>
      </div>
    </div>
  );
}