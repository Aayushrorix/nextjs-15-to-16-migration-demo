import { login } from './actions';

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
