// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Activity() {
  return (
    <div>
      <h2>Recent activity</h2>
      <p>3 projects updated this week</p>
    </div>
  );
}
