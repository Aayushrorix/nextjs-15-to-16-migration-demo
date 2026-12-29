export default function DashboardLayout({
  children,
  activity,
}: {
  children: React.ReactNode;
  activity: React.ReactNode;
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
      <section>{children}</section>
      <aside>{activity}</aside>
    </div>
  );
}
