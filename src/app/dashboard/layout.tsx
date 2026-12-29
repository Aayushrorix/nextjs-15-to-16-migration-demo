// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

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
