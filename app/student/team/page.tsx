"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";


export default function TeamPage() {
  const [teamId, setTeamId] =
    useState("");

  const [members, setMembers] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [currentEmail, setCurrentEmail] =
  useState("");

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    setCurrentEmail(
  user.email?.toLowerCase() || ""
);

    const { data: myRecord } =
      await supabase
        .from("team_members")
        .select("*")
        .eq(
  "student_email",
  user.email?.toLowerCase()
)
        .single();

    if (!myRecord) {
      setLoading(false);
      return;
    }

    setTeamId(myRecord.team_id);

    const { data: teamData } =
      await supabase
        .from("team_members")
        .select("*")
        .eq(
          "team_id",
          myRecord.team_id
        )
        .order(
          "cgpa",
          {
            ascending: false,
          }
        );

    setMembers(teamData || []);

    setLoading(false);
  };
const leader = members.find(
  (member) => member.is_leader
);

const avgCgpa =
  members.length > 0
    ? (
        members.reduce(
          (sum, member) =>
            sum +
            Number(member.cgpa),
          0
        ) / members.length
      ).toFixed(2)
    : "0";

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Loading Team...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "20px",
        }}
      >
        My Team
      </h1>

      {!teamId ? (
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          Team not found
        </div>
      ) : (
        <>
          
          <div
  style={{
    background: "#1e293b",
    padding: "25px",
    borderRadius: "16px",
    marginBottom: "25px",
  }}
>
  <h2
    style={{
      marginBottom: "15px",
    }}
  >
    👥 My Team
  </h2>

  <p>
    <strong>
      Team Leader:
    </strong>{" "}
    {leader?.student_name}
    {" "}
    👑
  </p>

  <p>
    <strong>
      Members:
    </strong>{" "}
    {members.length}
  </p>

  <p>
    <strong>
      Average CGPA:
    </strong>{" "}
    {avgCgpa}
  </p>

  <p>
    <strong>
      Team:
    </strong>{" "}
    {teamId}
  </p>
</div>

<h2
  style={{
    marginBottom: "15px",
  }}
>
  Team Members
</h2>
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
                <th
  style={{
    padding: "14px",
  }}
>
                  Roll Number
                </th>
                <th
  style={{
    padding: "14px",
  }}
>
                  Student Name
                </th>
                <th
  style={{
    padding: "14px",
  }}
>
                  CGPA
                </th>
               
              </tr>
            </thead>

            <tbody>
              {members.map(
                (member) => (
                  <tr
  key={member.id}
  style={{
    textAlign: "center",

    background:
      member.student_email?.toLowerCase() ===
      currentEmail
        ? "#164e63"
        : "transparent",
  }}
>
                    <td
  style={{
    padding: "14px",
    borderBottom:
      "1px solid #334155",
  }}
>
                      {
                        member.roll_number
                      }
                    </td>

                  <td
  style={{
    padding: "14px",
    borderBottom:
      "1px solid #334155",
  }}
>
  {member.student_name}

  {member.is_leader &&
    " 👑"}

  {member.student_email?.toLowerCase() ===
    currentEmail &&
    " (You)"}
</td>

                   <td
  style={{
    padding: "14px",
    borderBottom:
      "1px solid #334155",
  }}
>
                      {member.cgpa}
                    </td>

                  
                  </tr>
                )
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}