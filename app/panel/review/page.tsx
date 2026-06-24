"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function PanelReviewPage() {
  const [team, setTeam] =
    useState<any>(null);

  const [reviewType, setReviewType] =
    useState("");

  const [score, setScore] =
    useState("");

  const [remark, setRemark] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {
    const storedTeam =
      localStorage.getItem(
        "selectedReviewTeam"
      );

    if (storedTeam) {
      setTeam(
        JSON.parse(storedTeam)
      );
    }
  }, []);

  const submitReview =
    async () => {
      if (
        !reviewType ||
        !score
      ) {
        alert(
          "Please fill all required fields."
        );
        return;
      }

      try {
        setLoading(true);

        const {
          data: { user },
        } =
          await supabase.auth.getUser();

        if (!user) {
          alert(
            "User not found"
          );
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

        const { error } =
          await supabase
            .from("reviews")
            .insert([
              {
                team_id:
                  team.team_id,

                review_type:
                  reviewType,

                score:
                  Number(score),

                remark,

                panel_name:
                  userInfo.name,

                panel_email:
                  userInfo.email,
              },
            ]);

        if (error) {
          console.error(
            error
          );

          alert(
            "Failed to save review."
          );

          return;
        }

        alert(
          "Review submitted successfully."
        );

        setReviewType("");
        setScore("");
        setRemark("");
      } catch (error) {
        console.error(error);

        alert(
          "Something went wrong."
        );
      }

      setLoading(false);
    };

  if (!team) {
    return (
      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        No team selected.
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
        Conduct Review
      </h1>

      <div
        style={{
          background:
            "#1e293b",
          padding: "25px",
          borderRadius:
            "14px",
          maxWidth:
            "800px",
        }}
      >
        <h2>
          {team.team_id}
        </h2>

        <h3>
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

        <div
          style={{
            marginTop:
              "25px",
          }}
        >
          <label>
            Review Type
          </label>

          <select
            value={
              reviewType
            }
            onChange={(e) =>
              setReviewType(
                e.target.value
              )
            }
            style={{
              width: "100%",
              padding:
                "12px",
              marginTop:
                "8px",
              borderRadius:
                "8px",
              color:
                "black",
            }}
          >
            <option value="">
              Select Review
            </option>

            <option>
              Abstract Review
            </option>

            <option>
              Literature Review
            </option>

            <option>
              Design Review
            </option>

            <option>
              Implementation Review
            </option>
          </select>
        </div>

        <div
          style={{
            marginTop:
              "20px",
          }}
        >
          <label>
            Score
          </label>

          <input
            type="number"
            min="0"
            max="20"
            value={score}
            onChange={(e) =>
              setScore(
                e.target.value
              )
            }
            placeholder="Enter Score"
            style={{
              width: "100%",
              padding:
                "12px",
              marginTop:
                "8px",
              borderRadius:
                "8px",
            }}
          />
        </div>

        <div
          style={{
            marginTop:
              "20px",
          }}
        >
          <label>
            Remarks
          </label>

          <textarea
            rows={5}
            value={remark}
            onChange={(e) =>
              setRemark(
                e.target.value
              )
            }
            placeholder="Enter Remarks"
            style={{
              width: "100%",
              padding:
                "12px",
              marginTop:
                "8px",
              borderRadius:
                "8px",
            }}
          />
        </div>

        <button
          onClick={
            submitReview
          }
          disabled={
            loading
          }
          style={{
            background:
              "#16a34a",
            color:
              "white",
            border:
              "none",
            padding:
              "12px 20px",
            borderRadius:
              "8px",
            cursor:
              "pointer",
            marginTop:
              "25px",
            fontWeight:
              "bold",
          }}
        >
          {loading
            ? "Submitting..."
            : "Submit Review"}
        </button>
      </div>
    </div>
  );
}