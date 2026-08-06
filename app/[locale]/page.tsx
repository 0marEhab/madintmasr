import React from 'react';
import { useTranslations } from 'next-intl';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import AboutMadinetMasr from '../components/AboutCompany';
import ProjectFeatures from '../components/ProjectFeatures';
import ProjectIntro from '../components/ProjectIntro';
import ProjectDetails from '../components/ProjectDetails';
import RegistrationSection from '../components/RegistrationSection';
import DecorativeDivider from '../components/DecorativeDivider';
import Footer from '../components/Footer';
import { compoundsData } from '../data/compounds';

export default function Home() {
  const tHome = useTranslations('HomePage');
  const tCompounds = useTranslations('Compounds');

  return (
    <div className="relative min-h-screen bg-gray-50">
      <Navbar />
      <Hero />
      <ProjectFeatures 
        title={tHome('featuresTitle')}
        features={[
          { type: 'downpayment', text: tHome('featureDownpayment') },
          { type: 'area', text: tHome('featureArea') },
          { type: 'installments', text: tHome('featureInstallments') },
          { type: 'villa', text: tHome('featureVilla') }
        ]}
      />

      {/* Section Title: Our Projects */}
      <div className="pt-24 pb-8 bg-white text-center">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">{tHome('projectsSectionTitle')}</h3>
        <DecorativeDivider />
      </div>

      {compoundsData.map((compound) => (
        <React.Fragment key={compound.id}>
          <ProjectIntro
            title={tCompounds(`${compound.id}.introTitle`)}
            description={tCompounds(`${compound.id}.introDescription`)}
            logo={compound.introLogo}
          />
          <ProjectDetails
            locationTitle={tCompounds(`${compound.id}.locationTitle`)}
            locationImage={compound.locationImage}
            locationDescription={tCompounds(`${compound.id}.locationDescription`)}
            locationPoints={tCompounds.raw(`${compound.id}.locationPoints`)}
            featuresTitle={tCompounds(`${compound.id}.detailsFeaturesTitle`)}
            featuresImage={compound.detailsFeaturesImage}
            featuresList={tCompounds.raw(`${compound.id}.detailsFeaturesList`)}
            galleryImages={compound.galleryImages}
          />
          <RegistrationSection />
        </React.Fragment>
      ))}

      <AboutMadinetMasr />
      <Footer />
    </div>
  );
}
