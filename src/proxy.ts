import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getLiveProjectBySlug } from "@/lib/projects";

// /properties/[slug]/page.tsx calls notFound() for an unknown slug, but by then
// the response has already started streaming (loading UI / Suspense boundary),
// which locks the status at 200. Checking here, before anything streams, lets us
// rewrite unknown slugs to a path with no matching route so Next's real 404
// handling (and a correct HTTP 404 status) kicks in instead.
export async function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.match(/^\/properties\/([^/]+)\/?$/)?.[1];
  if (!slug) return NextResponse.next();

  const project = await getLiveProjectBySlug(decodeURIComponent(slug));
  if (project) return NextResponse.next();

  return NextResponse.rewrite(new URL("/properties-not-found", request.url));
}

export const config = {
  matcher: "/properties/:slug",
};
