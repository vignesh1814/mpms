"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function StudentDashboard() {
  const [user, setUser] =
    useState<any>(null);
    
    const [teamId, setTeamId] =
  useState("");

const [memberCount, setMemberCount] =
  useState(0);

const [projectTitle, setProjectTitle] =
  useState("Not Submitted");

const [abstractStatus, setAbstractStatus] =
  useState("Not Submitted");

  useEffect(() => {
    const loadUser = async () => {
  const {
    data: { user },
  } =
    await supabase.auth.getUser();

  setUser(user);

  if (!user) return;

  const email =
    user.email?.toLowerCase();

  const {
    data: myTeam,
  } = await supabase
    .from("team_members")
    .select("*")
    .eq(
      "student_email",
      email
    )
    .single();

  if (myTeam) {
    setTeamId(
      myTeam.team_id
    );

    const {
      data: members,
    } = await supabase
      .from("team_members")
      .select("*")
      .eq(
        "team_id",
        myTeam.team_id
      );

    setMemberCount(
      members?.length || 0
    );

    const {
      data: abstract,
    } = await supabase
      .from("abstracts")
      .select("*")
      .eq(
        "team_id",
        myTeam.team_id
      )
      .single();

    if (abstract) {
      setProjectTitle(
        abstract.project_title
      );

      setAbstractStatus(
        abstract.status
      );
    }
  }
};

    loadUser();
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

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <h2>Welcome</h2>

        <p>
          <strong>Name:</strong>{" "}
          {user?.user_metadata?.full_name ||
            user?.user_metadata?.name ||
            "Student"}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {user?.email}
        </p>
      </div>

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
          <h3>👥 My Team</h3>

<p>
  Team: {teamId || "-"}
</p>

<p>
  Members:
  {" "}
  {memberCount}
</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>📄 My Abstract</h3>

<p>
  {abstractStatus}
</p>

<p>
  {projectTitle}
</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          <h3>🎓 Guide</h3>

<p>
  Not Assigned Yet
</p>

          <p>
            Assigned guide
            information will
            appear here.
          </p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
         <h3>📊 Reviews</h3>

<p>
  No Reviews Yet
</p>

          <p>
            Review scores will
            appear here.
          </p>
        </div>
      </div>
    </div>
  );
}