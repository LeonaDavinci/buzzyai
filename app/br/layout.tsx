import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BrLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main lang="pt-BR">{children}</main>
      <Footer />
    </>
  );
}
