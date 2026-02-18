import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CandidateEnterprise from "@/components/CandidateEnterprise";
import PopularJobs from "@/components/PopularJobs";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CandidateEnterprise />
      <PopularJobs />
      <Footer />
    </main>
  );
}
