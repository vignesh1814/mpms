export default function TableWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow:
          "0px 4px 12px rgba(0,0,0,0.25)",
        marginTop: "20px",
      }}
    >
      {children}
    </div>
  );
}