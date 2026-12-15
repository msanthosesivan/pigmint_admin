import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { deleteMessage, getMessages } from "@/lib/content";

export const dynamic = "force-dynamic";
const no = () => NextResponse.json({ error: "Not signed in." }, { status: 401 });

export async function GET() {
  if (!isAdmin()) return no();
  return NextResponse.json(await getMessages());
}
export async function DELETE(req: Request) {
  if (!isAdmin()) return no();
  const id = new URL(req.url).searchParams.get("id") || "";
  await deleteMessage(id);
  return NextResponse.json(await getMessages());
}
