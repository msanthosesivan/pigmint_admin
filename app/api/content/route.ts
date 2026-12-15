import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/content";

export const dynamic = "force-dynamic";
const no = () => NextResponse.json({ error: "Not signed in." }, { status: 401 });

export async function GET() {
  if (!isAdmin()) return no();
  return NextResponse.json(await getContent());
}
export async function PUT(req: Request) {
  if (!isAdmin()) return no();
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
  return NextResponse.json(await saveContent(body));
}
