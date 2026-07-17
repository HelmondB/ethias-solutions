import { HeroSection } from '@/components/homepage/HeroSection';
import { ProblemCards } from '@/components/homepage/ProblemCards';
import { HowItWorks } from '@/components/homepage/HowItWorks';
import { FeaturedSolution } from '@/components/homepage/FeaturedSolution';
import { SocialProof } from '@/components/homepage/SocialProof';
import { FinalCTA } from '@/components/homepage/FinalCTA';

const Homepage = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ProblemCards />
      <HowItWorks />
      <FeaturedSolution />
      <SocialProof />
      <FinalCTA />
    </div>
  );
};

export default Homepage;
