import { login } from './actions';

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const { next, error } = await searchParams;
  return (
    <main>
      <h1>Sign in</h1>
      {error && <p role="alert">Wrong password</p>}
      <form action={login}>
        <input type="hidden" name="next" value={next ?? '/dashboard'} />
        <input name="password" type="password" placeholder="demo-password" />
        <button type="submit">Sign in</button>
      </form>
    </main>
  );
}
