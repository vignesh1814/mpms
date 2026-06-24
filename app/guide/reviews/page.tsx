"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function GuideReviewsPage() {
  const [reviews, setReviews] =
    useState<any[]>([]);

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
          data: allocations,
        } = await supabase
          .from("guide_allocations")
          .select("*")
          .eq(
            "guide_email",
            user.email
          );

        if (
          !allocations ||
          allocations.length === 0
        ) {
          setLoading(false);
          return;
        }

        const teamIds =
          allocations.map(
            (a) => a.team_id
          );

        const {
          data: reviewData,
        } = await supabase
          .from("reviews")
          .select("*")
          .in(
            "team_id",
            teamIds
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
        Team Reviews
      </h1>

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
                        review.team_id
                      }
                    </h2>

                    <p>
                      {
                        review.review_type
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

                <p>
                  <strong>
                    Panel :
                  </strong>{" "}
                  {
                    review.panel_name
                  }
                </p>

                <p>
                  <strong>
                    Remarks :
                  </strong>{" "}
                  {
                    review.remark
                  }
                </p>

                <p
                  style={{
                    marginTop:
                      "10px",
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