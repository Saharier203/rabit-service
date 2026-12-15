import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/Navbar";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { ScrollProgress } from "@/components/layout/ScrollProgress";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <RouteProgress />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
