import Link from 'next/link';
import getConfig from 'next/config';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  const { publicRuntimeConfig } = getConfig();
  return (
    <main>
      <h1>{publicRuntimeConfig.appName}</h1>
      <p>
        <Link href="/dashboard">Go to your projects</Link>
      </p>
    </main>
  );
}
