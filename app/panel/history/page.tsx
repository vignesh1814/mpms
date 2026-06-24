"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ReviewHistoryPage() {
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
          data: reviewData,
          error,
        } = await supabase
          .from("reviews")
          .select("*")
          .eq(
            "panel_email",
            user.email
          )
          .order(
            "created_at",
            {
              ascending: false,
            }
          );

        if (error) {
          console.error(error);
          setLoading(false);
          return;
        }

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
          padding: "30px",
        }}
      >
        Loading Review History...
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
          No Reviews Submitted Yet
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
                    Remarks:
                  </strong>{" "}
                  {
                    review.remark
                  }
                </p>

                <p>
                  <strong>
                    Team:
                  </strong>{" "}
                  {
                    review.team_id
                  }
                </p>

                <p
                  style={{
                    marginTop:
                      "12px",
                    color:
                      "#94a3b8",
                  }}
                >
                  Submitted on:
                  {" "}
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