// React canary (bundled by Next.js App Router) exposes <ViewTransition>,
// but the installed @types/react release predates it. Minimal ambient typing
// for experimental.viewTransition usage — see node_modules/next/dist/docs/01-app/02-guides/view-transitions.md
import type { ReactNode } from "react";

declare module "react" {
  type ViewTransitionClassToken = string | Record<string, string>;

  export const ViewTransition: (props: {
    name?: string;
    children?: ReactNode;
    share?: ViewTransitionClassToken;
    enter?: ViewTransitionClassToken;
    exit?: ViewTransitionClassToken;
    update?: ViewTransitionClassToken;
    layout?: ViewTransitionClassToken;
    default?: ViewTransitionClassToken;
  }) => ReactNode;
}
