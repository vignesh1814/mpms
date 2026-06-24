interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({
  status,
}: StatusBadgeProps) {
  let background =
    "#475569";

  if (
    status === "Approved"
  ) {
    background =
      "#16a34a";
  } else if (
    status === "Rejected"
  ) {
    background =
      "#dc2626";
  } else if (
    status === "Pending"
  ) {
    background =
      "#ca8a04";
  }

  return (
    <span
      style={{
        background,
        color: "white",
        padding:
          "6px 12px",
        borderRadius:
          "999px",
        fontSize:
          "13px",
        fontWeight:
          "bold",
      }}
    >
      {status}
    </span>
  );
}