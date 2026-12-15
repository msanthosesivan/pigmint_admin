import { promises as fs } from "fs";
import { redirect } from "next/navigation";
import AdminApp from "@/components/AdminApp";
import { isAdmin, usingDefaultPassword } from "@/lib/auth";
import { DATA_DIR, getContent, getMessages } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAdmin()) redirect("/login");
  const [content, messages] = await Promise.all([getContent(), getMessages()]);
  const dataFound = await fs.access(DATA_DIR).then(() => true, () => false);
  return <AdminApp initial={content} initialMessages={messages} defaultPassword={usingDefaultPassword()} dataDir={DATA_DIR} dataFound={dataFound} siteUrl={process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"} />;
}
