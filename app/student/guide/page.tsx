"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GuidePage() {
  const [guide, setGuide] =
    useState<any>(null);

  const [teamId, setTeamId] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadGuide();
  }, []);

  const loadGuide = async () => {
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
        data: myTeam,
      } = await supabase
        .from("team_members")
        .select("*")
        .eq(
          "student_email",
          user.email
        )
        .single();

      if (!myTeam) {
        setLoading(false);
        return;
      }

      setTeamId(
        myTeam.team_id
      );

      const {
        data: guideData,
      } = await supabase
        .from(
          "guide_allocations"
        )
        .select("*")
        .eq(
          "team_id",
          myTeam.team_id
        )
        .single();

      setGuide(guideData);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Loading Guide...
      </div>
    );
  }

  return (
    <div>
      <h1
        style={{
          fontSize: "32px",
          marginBottom: "25px",
        }}
      >
        My Guide
      </h1>

      {!guide ? (
        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
            color: "white",
          }}
        >
          Guide not assigned yet.
        </div>
      ) : (
        <div
          style={{
            background:
              "#1e293b",
            padding: "25px",
            borderRadius:
              "16px",
            color: "white",
            maxWidth:
              "700px",
          }}
        >
          <h2
            style={{
              marginBottom:
                "20px",
            }}
          >
            🎓 Assigned Guide
          </h2>

          <p>
            <strong>
              Guide Name:
            </strong>{" "}
            {
              guide.guide_name
            }
          </p>

          <p>
            <strong>
              Guide Email:
            </strong>{" "}
            {
              guide.guide_email
            }
          </p>

          <p>
            <strong>
              Department:
            </strong>{" "}
            {
              guide.department
            }
          </p>

          <p>
            <strong>
              Team ID:
            </strong>{" "}
            {teamId}
          </p>
        </div>
      )}
    </div>
  );
}