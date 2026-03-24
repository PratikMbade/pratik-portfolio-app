import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { blogPosts } from "@/lib/data";
import Link from "next/link";
import { Calendar, ArrowLeft, ArrowRight } from "lucide-react";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
         <main className="flex-1 max-w-2xl mx-auto px-4 py-10">
        <p>Coming soon</p>
      </main>
      <Footer />
    </div>
  );
}
