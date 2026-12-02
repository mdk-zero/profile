import { BlogHeader } from "@/components/blog/BlogHeader";
import { Footer } from "@/components/layout/Footer";

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BlogHeader />
      <main>{children}</main>
      <Footer />
    </>
  );
}
