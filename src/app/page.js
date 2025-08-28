import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Instructors from './components/Instructors'; // Corrected import
import Outcomes from './components/Outcomes';
import HowItWorks from './components/HowItWorks';
import RefundPromise from './components/RefundPromise';
import Testimonials from './components/Testimonials';
import FAQs from './components/FAQs';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Header />
      <Hero />
      <Courses />
      <Instructors />
      <Outcomes />
      <HowItWorks />
      <RefundPromise />
      <Testimonials />
      <FAQs />
      <LeadForm />
      <Footer />
    </main>
  );
}
