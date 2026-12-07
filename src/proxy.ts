import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Adds the locale to every URL (/ → /en). Password checks for case studies
// happen in the case study page itself, not here.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
