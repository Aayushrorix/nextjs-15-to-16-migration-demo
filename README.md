# Next.js 15 to 16 Migration Demo

A small Projects Dashboard built on Next.js 15.5, then upgraded to Next.js 16.5 one commit at a time. It goes with the Rorix Technologies blog post on upgrading Next.js 15 to 16.

The app uses the App Router with middleware (now proxy) auth, Server Actions with cache tags, a parallel route, `next/image` with local and remote images, runtime config and a custom webpack setting: the parts most likely to break in an upgrade.

## Branches

| Branch | What it contains |
| --- | --- |
| `v15` | The starting app on Next.js 15.5.31 and React 19.1 |
| `v16` | The same app on Next.js 16.5.3 and React 19.3. Each fix is its own commit |

```bash
git diff v15 v16
git log --oneline v15..v16
```

## Upgrade commits on `v16`

1. Run the official upgrade codemod (`npx @next/codemod@canary upgrade latest`)
2. Remove the `instant` opt-outs the codemod added (they require `cacheComponents`)
3. Remove the custom `webpack` config so the Turbopack build runs
4. Replace `publicRuntimeConfig` and `next/config` with an environment variable
5. Accept the `tsconfig.json` changes `next build` makes on its own
6. Use `updateTag` in the Server Action (`revalidateTag` now needs a second argument)
7. Add `images.localPatterns` for a versioned local image, and move `images.domains` to `remotePatterns`
8. Migrate `next lint` to the ESLint CLI, then clean up the generated config
9. Commit the `AGENTS.md` that `next dev` now generates

## Run it

Requires Node.js 20.9 or later.

```bash
npm ci
npm run build
npm start            # http://localhost:3000, password: demo-password
npm run smoke        # in a second terminal: 8 status-code checks
npm run lint
```

## Blog post

Read the full write-up on the Rorix Technologies blog: [https://www.rorixtech.com/blogs/next-js-15-to-16-upgrade-a-tested-step-by-step-guide](https://www.rorixtech.com/blogs/next-js-15-to-16-upgrade-a-tested-step-by-step-guide)
