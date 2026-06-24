"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function StudentReviewsPage() {
  const [reviews, setReviews] =
    useState<any[]>([]);

  const [teamId, setTeamId] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews =
    async () => {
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
          data: member,
        } = await supabase
          .from("team_members")
          .select("*")
          .eq(
            "student_email",
            user.email
          )
          .single();

        if (!member) {
          setLoading(false);
          return;
        }

        setTeamId(
          member.team_id
        );

        const {
          data: reviewData,
        } = await supabase
          .from("reviews")
          .select("*")
          .eq(
            "team_id",
            member.team_id
          )
          .order(
            "created_at",
            {
              ascending: false,
            }
          );

        setReviews(
          reviewData || []
        );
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
        }}
      >
        Loading Reviews...
      </div>
    );
  }

  return (
    <div>
      <h1
        style={{
          fontSize: "38px",
          fontWeight: "bold",
          marginBottom: "25px",
        }}
      >
        Review History
      </h1>

      <div
        style={{
          background:
            "#1e293b",
          padding: "20px",
          borderRadius:
            "12px",
          marginBottom:
            "25px",
        }}
      >
        <h3>
          Team ID :
          {" "}
          {teamId}
        </h3>

        <p>
          Reviews submitted
          by panel members.
        </p>
      </div>

      {reviews.length === 0 ? (
        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
          }}
        >
          No Reviews Available
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gap: "20px",
          }}
        >
          {reviews.map(
            (review) => (
              <div
                key={
                  review.id
                }
                style={{
                  background:
                    "#1e293b",
                  padding:
                    "20px",
                  borderRadius:
                    "12px",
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
                  <div>
                    <h2>
                      {
                        review.review_type
                      }
                    </h2>

                    <p>
                      Reviewed By :
                      {" "}
                      {
                        review.panel_name
                      }
                    </p>
                  </div>

                  <div
                    style={{
                      background:
                        "#16a34a",
                      padding:
                        "8px 14px",
                      borderRadius:
                        "20px",
                      fontWeight:
                        "bold",
                    }}
                  >
                    Score :
                    {" "}
                    {
                      review.score
                    }
                  </div>
                </div>

                <h4>
                  Remarks
                </h4>

                <p>
                  {
                    review.remark
                  }
                </p>

                <p
                  style={{
                    marginTop:
                      "15px",
                    color:
                      "#94a3b8",
                    fontSize:
                      "14px",
                  }}
                >
                  {new Date(
                    review.created_at
                  ).toLocaleString()}
                </p>
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}