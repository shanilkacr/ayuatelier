import "@/puck/editor/puck-theme.css";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="ayu-editor"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}
