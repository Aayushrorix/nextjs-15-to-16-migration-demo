import Link from 'next/link';
import getConfig from 'next/config';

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
