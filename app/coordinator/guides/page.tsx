"use client";

import PageHeader from "@/components/PageHeader";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GuideAllocationPage() {
  const [submissions, setSubmissions] =
    useState<any[]>([]);

  const [guideAssignments, setGuideAssignments] =
    useState<any>({});

  const [searchGuide, setSearchGuide] =
  useState<any>({});

  const [guides, setGuides] =
    useState<any[]>([]);

  useEffect(() => {
    loadApprovedProjects();
    loadGuides();
  }, []);

  const loadApprovedProjects =
    async () => {
      const { data, error } =
        await supabase
          .from("abstracts")
          .select("*")
          .eq(
            "status",
            "Approved"
          );

      if (error) {
        console.error(error);
        return;
      }

      setSubmissions(data || []);
    };

  const loadGuides =
    async () => {
      const { data, error } =
        await supabase
          .from("users")
          .select("*")
          .eq("role", "Guide");

      if (error) {
        console.error(error);
        return;
      }

      setGuides(data || []);
    };

  const assignGuide = async (
    teamId: string
  ) => {
    const guideEmail =
      guideAssignments[teamId];

    if (!guideEmail) {
      alert(
        "Please select a guide."
      );
      return;
    }

    const selectedGuide =
      guides.find(
        (guide) =>
          guide.email ===
          guideEmail
      );

    if (!selectedGuide) {
      alert(
        "Guide not found."
      );
      return;
    }

    try {
      const {
        data: existing,
      } = await supabase
        .from(
          "guide_allocations"
        )
        .select("*")
        .eq(
          "team_id",
          teamId
        )
        .maybeSingle();

      if (existing) {
        alert(
          "Guide already assigned."
        );
        return;
      }

      const { error } =
        await supabase
          .from(
            "guide_allocations"
          )
          .insert([
            {
              team_id:
                teamId,

              guide_name:
                selectedGuide.name,

              guide_email:
                selectedGuide.email,

              department:
                selectedGuide.department,
            },
          ]);

      if (error) {
        console.error(
          error
        );

        alert(
          "Failed to assign guide"
        );

        return;
      }

      alert(
        `Guide assigned to ${teamId}`
      );
    } catch (err) {
      console.error(err);

      alert(
        "Something went wrong"
      );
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
      <PageHeader
        title="Guide Allocation"
        subtitle="Assign faculty guides and monitor guide allocations."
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
          No Approved Projects
          Found
        </div>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse:
              "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "#1e293b",
              }}
            >
              <th>Team ID</th>
              <th>
                Project Title
              </th>
              <th>Domain</th>
              <th>Guide</th>
              <th>Method</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {submissions.map(
              (
                submission,
                index
              ) => (
                <tr
                  key={index}
                  style={{
                    textAlign:
                      "center",
                  }}
                >
                  <td>
                    {
                      submission.team_id
                    }
                  </td>

                  <td>
                    {
                      submission.project_title
                    }
                  </td>

                  <td>
                    {
                      submission.domain
                    }
                  </td>

                 <td
  style={{
    minWidth: "250px",
  }}
>
  <input
    type="text"
    placeholder="Search Guide..."
    value={
      searchGuide[
        submission.team_id
      ] || ""
    }
    onChange={(e) =>
      setSearchGuide({
        ...searchGuide,
        [submission.team_id]:
          e.target.value,
      })
    }
    style={{
      width: "220px",
      padding: "8px",
      borderRadius: "6px",
      marginBottom: "5px",
    }}
  />

  <div
    style={{
      background: "white",
      color: "black",
      maxHeight: "120px",
      overflowY: "auto",
      borderRadius: "6px",
    }}
  >
   {searchGuide[
  submission.team_id
] &&
  guides
    .filter((guide) =>
      guide.name
        .toLowerCase()
        .includes(
          searchGuide[
            submission.team_id
          ].toLowerCase()
        )
    )
    .slice(0, 5)
    .map((guide) => (
      <div
        key={guide.email}
        onClick={() => {
          setGuideAssignments({
            ...guideAssignments,
            [submission.team_id]:
              guide.email,
          });

          setSearchGuide({
            ...searchGuide,
            [submission.team_id]:
              guide.name,
          });
        }}
        style={{
          padding: "8px",
          cursor: "pointer",
          borderBottom:
            "1px solid #ddd",
        }}
      >
        {guide.name}
      </div>
    ))}
  </div>
</td>

                  <td>
                    {guideAssignments[
                      submission
                        .team_id
                    ]
                      ? "Selected"
                      : "Not Assigned"}
                  </td>

                  <td>
                    <button
                      onClick={() =>
                        assignGuide(
                          submission.team_id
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
                          "8px 15px",
                        borderRadius:
                          "6px",
                        cursor:
                          "pointer",
                      }}
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}