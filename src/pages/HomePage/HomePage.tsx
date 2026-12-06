import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AdvantagesSection } from '@/src/widgets/AdvantagesSection/AdvantagesSection';
import { FeedbackSection } from '@/src/widgets/FeedbackSection/FeedbackSection';
import { HeroSection } from '@/src/widgets/HeroSection/HeroSection';
import { ReviewsSection } from '@/src/widgets/ReviewsSection/ReviewsSection';
import { ServicesPreview } from '@/src/widgets/ServicesPreview/ServicesPreview';

export function HomePage() {
  const [selectedSubject, setSelectedSubject] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.hash === '#booking') {
      const target = document.getElementById('booking');
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  function scrollToBooking(subject = '') {
    if (subject) {
      setSelectedSubject(subject);
    }
    const target = document.getElementById('booking');
    target?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <>
      <HeroSection onBookClick={() => scrollToBooking()} />
      <AdvantagesSection />
      <ServicesPreview onSelectService={(title) => scrollToBooking(title)} />
      <ReviewsSection />
      <FeedbackSection selectedSubject={selectedSubject} />
    </>
  );
}
