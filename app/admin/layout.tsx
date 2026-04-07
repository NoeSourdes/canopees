import { auth } from "@/auth";
import { AdminSidebar } from "@/components/admin/sidebar";
import { SessionProvider } from "@/components/admin/session-provider";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session?.user) {
    return <>{children}</>;
  }

  return (
    <SessionProvider>
      <div className="flex min-h-screen">
        <AdminSidebar user={session.user} />
        <div className="flex-1 overflow-auto">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </div>
    </SessionProvider>
  );
}
