"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function CoordinatorReviewsPage() {
  const [reviews, setReviews] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews =
    async () => {
      const { data, error } =
        await supabase
          .from("reviews")
          .select("*")
          .order(
            "created_at",
            {
              ascending: false,
            }
          );

      if (!error) {
        setReviews(data || []);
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
        Review Management
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
          }}
        >
          <h3>
            📝 Total Reviews
          </h3>

          <h1>
            {reviews.length}
          </h1>
        </div>

        <div
          style={{
            background:
              "#1e293b",
            padding: "20px",
            borderRadius:
              "12px",
          }}
        >
          <h3>
            👥 Teams Reviewed
          </h3>

          <h1>
            {
              [
                ...new Set(
                  reviews.map(
                    (r) =>
                      r.team_id
                  )
                ),
              ].length
            }
          </h1>
        </div>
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
                    Panel:
                  </strong>{" "}
                  {
                    review.panel_name
                  }
                </p>

                <p>
                  <strong>
                    Remarks:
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