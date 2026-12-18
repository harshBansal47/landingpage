export const dynamic = "force-static";

export function GET(request: Request) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const target = new URL(`${basePath}/harsh_resume.pdf`, request.url);
  return Response.redirect(target, 302);
}
