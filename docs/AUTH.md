# Add auth to SignalDesk

Auth is off by default so you can run the starter with zero config. When you
want sign in, Convex Auth wires up in a few minutes. This guide uses the Password
provider so you do not need any OAuth keys to start. You can swap in GitHub or
Google later.

Reference: Convex Auth docs at https://labs.convex.dev/auth and the setup guide
at https://labs.convex.dev/auth/setup

## 1. Install

```bash
npm install @convex-dev/auth @auth/core
```

## 2. Run the auth setup helper

This generates the signing keys and sets the required backend environment
variables for you.

```bash
npx @convex-dev/auth
```

## 3. Add the auth provider config

Create `convex/auth.ts`:

```ts
import { convexAuth } from "@convex-dev/auth/server";
import { Password } from "@convex-dev/auth/providers/Password";

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [Password],
});
```

## 4. Add the auth tables to the schema

In `convex/schema.ts`, import and spread the auth tables:

```ts
import { defineSchema, defineTable } from "convex/server";
import { authTables } from "@convex-dev/auth/server";
import { v } from "convex/values";

export default defineSchema({
  ...authTables,
  // ...your existing tables (leads, activity)
});
```

## 5. Register the auth HTTP routes

In `convex/http.ts`, add the auth routes alongside the static routes:

```ts
import { httpRouter } from "convex/server";
import { registerStaticRoutes } from "@convex-dev/static-hosting";
import { auth } from "./auth";
import { components } from "./_generated/api";

const http = httpRouter();
auth.addHttpRoutes(http);
registerStaticRoutes(http, components.selfHosting);

export default http;
```

## 6. Wrap the frontend with the auth provider

In `src/main.tsx`, swap `ConvexProvider` for `ConvexAuthProvider`:

```tsx
import { ConvexAuthProvider } from "@convex-dev/auth/react";
import { convex } from "./convexClient";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ConvexAuthProvider client={convex}>
      <App />
    </ConvexAuthProvider>
  </StrictMode>,
);
```

## 7. Gate the app

Use the auth state to show a sign in form. Minimal example:

```tsx
import { Authenticated, Unauthenticated } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";

function SignIn() {
  const { signIn } = useAuthActions();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        void signIn("password", data);
      }}
    >
      <input name="email" placeholder="email" />
      <input name="password" type="password" placeholder="password" />
      <input name="flow" type="hidden" value="signIn" />
      <button type="submit">Sign in</button>
    </form>
  );
}
```

Wrap protected UI in `<Authenticated>` and the sign in form in
`<Unauthenticated>`.

## 8. Protect your Convex functions

Add an identity check to any function that should require a signed in user:

```ts
import { getAuthUserId } from "@convex-dev/auth/server";

export const add = mutation({
  args: { company: v.string() },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) throw new Error("Not signed in");
    // ...rest of the mutation
  },
});
```

## 9. Flip the flag

Set `VITE_AUTH_ENABLED=true` in `.env.local` so your fork knows auth is on.

That is it. For OAuth providers, security checklist, and production callback
URLs, see https://labs.convex.dev/auth/setup and the project skill
`signaldesk-enable-auth`.
