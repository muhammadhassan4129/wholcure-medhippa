// import Navbar from './src/components/Navbar'
import Navbar from './src/components/Navbar';
import Hero from './src/components/Hero';
import ScriptInit from './src/components/ScriptInit';
import ServicesOverview from './src/components/ServicesOverview';
import ArRecoveryHighlight from './src/components/ArRecoveryHighlight';
import ProcessSection from './src/components/ProcessSection';
import WhyChooseUs from './src/components/WhyChooseUs';
import CtaBanner from './src/components/CtaBanner';
// import Footer from './src/components/Footer';
import AboutSection from './src/components/AboutSection'
import TrustBadges from './src/components/TrustBadges'

export default function Home() {
  return (
    <main>
      <ScriptInit />
      {/* <Navbar /> */}
      <Hero />
      <TrustBadges />
      <AboutSection />
      <ServicesOverview />
      <ArRecoveryHighlight />
      <ProcessSection />
      <WhyChooseUs />
      <CtaBanner />
      {/* <Footer /> */}
    </main>
  );
}