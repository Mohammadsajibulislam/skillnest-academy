import Hero from "@/components/home/Hero";
import FeaturedCourses from "@/components/home/FeaturedCourses";
import StatsCounter from "@/components/home/StatsCounter";
import TopInstructors from "@/components/home/TopInstructors";
import StudentReviews from "@/components/home/StudentReviews";
import FAQ from "@/components/home/FAQ";
import Newsletter from "@/components/home/Newsletter";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCourses />
      <StatsCounter />
      <TopInstructors />
      <StudentReviews />
      <FAQ />
      <Newsletter />
    </>
  );
}