import React from 'react';
import styled from 'styled-components';
import AutofitGrid from 'components/AutofitGrid';
import BasicCard from 'components/BasicCard';
import Container from 'components/Container';
import { media } from 'utils/media';

const FEATURES = [
  {
    imageUrl: '/grid-icons/asset-1.svg',
    title: 'Business Websites',
    description: 'Modern websites with enquiry forms, WhatsApp CTA and SEO-ready structure.',
  },
  {
    imageUrl: '/grid-icons/asset-2.svg',
    title: 'Mobile Apps',
    description: 'Customer, staff and business operation apps connected with your workflow.',
  },
  {
    imageUrl: '/grid-icons/asset-3.svg',
    title: 'Admin Dashboards',
    description: 'Dashboards to manage leads, customers, billing, reports and daily operations.',
  },
  {
    imageUrl: '/grid-icons/asset-4.svg',
    title: 'Business Software',
    description: 'Custom software for hospitals, schools, pharmacies, shops and service businesses.',
  },
  {
    imageUrl: '/grid-icons/asset-5.svg',
    title: 'Monthly Maintenance',
    description: 'Updates, fixes, improvements and technical support after launch.',
  },
  {
    imageUrl: '/grid-icons/asset-6.svg',
    title: 'Long-Term Support',
    description: 'A technology partner that stays with your business as it grows.',
  },
  {
    imageUrl: '/grid-icons/asset-7.svg',
    title: 'Hospital Management Software',
    description: 'Manage patients, appointments, doctors, billing, lab, pharmacy and reports from one simple platform.',
  },
  {
    imageUrl: '/grid-icons/asset-8.svg',
    title: 'Retail & Inventory Systems',
    description: 'Tools for stock, sales, customers, billing and daily business reports.',
  },
  {
    imageUrl: '/grid-icons/asset-9.svg',
    title: 'Complete Digital System',
    description: 'Website, app, dashboard, software and support planned as one business setup.',
  },
];

export default function Features() {
  return (
    <Container>
      <CustomAutofitGrid>
        {FEATURES.map((singleFeature, idx) => (
          <BasicCard key={singleFeature.title} {...singleFeature} />
        ))}
      </CustomAutofitGrid>
    </Container>
  );
}

const CustomAutofitGrid = styled(AutofitGrid)`
  --autofit-grid-item-size: 40rem;

  ${media('<=tablet')} {
    --autofit-grid-item-size: 30rem;
  }

  ${media('<=phone')} {
    --autofit-grid-item-size: 100%;
  }
`;
