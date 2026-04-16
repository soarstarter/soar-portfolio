import { AppFooter } from "@/components/app-footer";
import { AppHeader } from "@/components/app-header";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="sm:border-x border-border max-w-5xl mx-auto min-h-screen flex flex-col">
      <AppHeader />
      <main className="relative flex-1 pt-10">{children}</main>
      <AppFooter />
    </div>
  );
}
