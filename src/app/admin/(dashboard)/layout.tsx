import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { getSession } from "@/lib/auth";
import styles from "./layout.module.css";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/admin/login");
  return (
    <div className={styles.shell}>
      <AdminSidebar name={session.name} role={session.role} />
      <div className={styles.content}>{children}</div>
    </div>
  );
}
