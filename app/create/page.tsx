import { CreateStudio } from "@/components/create-studio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { requireSession } from "@/lib/session";

export default async function CreatePage() {
  const session = await requireSession();
  return (
    <main className="min-h-screen bg-[#f7efe3]">
      <SiteHeader />
      <CreateStudio userName={session.name} />
      <SiteFooter />
    </main>
  );
}
