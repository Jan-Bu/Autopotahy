import { Helmet } from 'react-helmet-async';
import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/sections/HeroSection';
import { NewArrivalsSection } from '@/components/sections/NewArrivalsSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { useLanguage } from '@/contexts/LanguageContext';

const Index = () => {
  const { t } = useLanguage();

  return (
    <>
      <Helmet>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="keywords" content={t.meta.keywords} />
        <meta property="og:title" content={t.meta.title} />
        <meta property="og:description" content={t.meta.description} />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://autostyle-covers.com" />
      </Helmet>
      <Layout>
        <HeroSection />
        <NewArrivalsSection />
        <AboutSection />
        <ReviewsSection />
      </Layout>
    </>
  );
};

export default Index;
