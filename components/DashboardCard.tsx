interface DashboardCardProps {
  title: string;
  value: number | string;
  icon: string;
}

export default function DashboardCard({
  title,
  value,
  icon,
}: DashboardCardProps) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "16px",
        padding: "25px",
        boxShadow:
          "0px 4px 12px rgba(0,0,0,0.25)",
        transition: "0.3s",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          fontSize: "28px",
          marginBottom: "10px",
        }}
      >
        {icon}
      </div>

      <div
        style={{
          fontSize: "15px",
          color: "#cbd5e1",
          marginBottom: "8px",
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontSize: "34px",
          fontWeight: "bold",
          color: "#22d3ee",
        }}
      >
        {value}
      </div>
    </div>
  );
}