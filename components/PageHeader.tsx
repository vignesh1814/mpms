interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export default function PageHeader({
  title,
  subtitle,
}: PageHeaderProps) {
  return (
    <div
      style={{
        marginBottom: "30px",
      }}
    >
      <h1
        style={{
          fontSize: "36px",
          fontWeight: "bold",
          marginBottom: "8px",
        }}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          style={{
            color: "#94a3b8",
            fontSize: "15px",
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}