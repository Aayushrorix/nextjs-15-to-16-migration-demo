import Link from 'next/link';

// next/config was removed in Next.js 16. Read settings from environment variables instead.
const appName = process.env.NEXT_PUBLIC_APP_NAME ?? 'Projects Dashboard';

export default function Home() {
  return (
    <main>
      <h1>{appName}</h1>
      <p>
        <Link href="/dashboard">Go to your projects</Link>
      </p>
    </main>
  );
}
