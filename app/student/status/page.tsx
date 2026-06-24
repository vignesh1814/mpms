"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function StudentStatusPage() {
  const [abstract, setAbstract] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadAbstract();
  }, []);

  const loadAbstract = async () => {
    const {
      data: { user },
    } =
      await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } =
      await supabase
        .from("abstracts")
        .select("*")
        .eq(
          "submitted_by",
          user.email
        )
        .order(
          "created_at",
          {
            ascending: false,
          }
        )
        .limit(1)
        .single();

    if (!error) {
      setAbstract(data);
    }

    setLoading(false);
  };

  const getStatusColor = (
    status: string
  ) => {
    switch (status) {
      case "Approved":
        return "#16a34a";

      case "Rejected":
        return "#dc2626";

      default:
        return "#facc15";
    }
  };

  if (loading) {
    return (
      <div
        style={{
          padding: "30px",
          color: "white",
        }}
      >
        Loading...
      </div>
    );
  }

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
          marginBottom: "25px",
        }}
      >
        Abstract Status
      </h1>

      {!abstract ? (
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "12px",
          }}
        >
          No Abstract Submitted Yet
        </div>
      ) : (
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "16px",
            maxWidth: "800px",
          }}
        >
          <h2>
            {
              abstract.project_title
            }
          </h2>

          <p>
            <strong>
              Team ID:
            </strong>{" "}
            {
              abstract.team_id
            }
          </p>

          <p>
            <strong>
              Domain:
            </strong>{" "}
            {
              abstract.domain
            }
          </p>

          <p>
            <strong>
              Submitted By:
            </strong>{" "}
            {
              abstract.submitted_by
            }
          </p>

          <p>
            <strong>
              Submitted On:
            </strong>{" "}
            {new Date(
              abstract.created_at
            ).toLocaleString()}
          </p>

          <div
            style={{
              marginTop: "20px",
              padding: "15px",
              borderRadius: "12px",
              background:
                getStatusColor(
                  abstract.status
                ),
              color: "white",
              fontWeight:
                "bold",
              fontSize: "18px",
              width: "fit-content",
            }}
          >
            Status:{" "}
            {
              abstract.status
            }
          </div>
        </div>
      )}
    </div>
  );
}