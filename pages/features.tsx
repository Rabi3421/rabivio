import styled from 'styled-components';
import AutofitGrid from 'components/AutofitGrid';
import BasicCard from 'components/BasicCard';
import Page from 'components/Page';
import SectionTitle from 'components/SectionTitle';
import YoutubeVideo from 'components/YoutubeVideo';
import { media } from 'utils/media';

const FEATURES = [
  {
    imageUrl: '/grid-icons/asset-1.svg',
    title: 'Website Development',
    description: 'Modern business websites with enquiry forms, WhatsApp CTA and SEO-ready structure.',
  },
  {
    imageUrl: '/grid-icons/asset-2.svg',
    title: 'Mobile App Development',
    description: 'Customer, staff and operation apps connected with your business workflow.',
  },
  {
    imageUrl: '/grid-icons/asset-3.svg',
    title: 'Dashboard Development',
    description: 'Admin dashboards for leads, customers, billing, reports and daily operations.',
  },
  {
    imageUrl: '/grid-icons/asset-4.svg',
    title: 'Business Management Software',
    description: 'Custom software for hospitals, schools, pharmacies, shops and service businesses.',
  },
  {
    imageUrl: '/grid-icons/asset-5.svg',
    title: 'Monthly Maintenance & Support',
    description: 'Updates, fixes, improvements and technical support after launch.',
  },
  {
    imageUrl: '/grid-icons/asset-6.svg',
    title: 'Hospital Management Software',
    description: 'Manage patients, appointments, doctors, billing, lab, pharmacy and reports from one simple platform.',
  },
  {
    imageUrl: '/grid-icons/asset-7.svg',
    title: 'Customer & Staff Portals',
    description: 'Secure portals for customers, employees and owners to access the right information.',
  },
  {
    imageUrl: '/grid-icons/asset-8.svg',
    title: 'Retail & Inventory Systems',
    description: 'Software for stock, sales, customers, billing and business reports.',
  },
  {
    imageUrl: '/grid-icons/asset-9.svg',
    title: 'Complete Digital System',
    description: 'Website, app, dashboard, business software and monthly support under one partner.',
  },
];

export default function FeaturesPage() {
  return (
    <Page
      title="Services"
      seoTitle="Services | RABIVIO Technologies"
      description="From websites and mobile apps to dashboards and monthly maintenance, RABIVIO helps businesses launch and manage their complete digital system."
    >
      <Wrapper>
        <SectionTitle>Digital solutions for business owners</SectionTitle>
        <YoutubeVideo url="https://www.youtube.com/watch?v=BggrpKfqh1c" />
        <CustomAutofitGrid>
          {FEATURES.map((singleFeature, idx) => (
            <BasicCard key={singleFeature.title} {...singleFeature} />
          ))}
        </CustomAutofitGrid>
      </Wrapper>
    </Page>
  );
}

const Wrapper = styled.div`
  & > *:not(:first-child) {
    margin-top: 10rem;
  }
`;

const CustomAutofitGrid = styled(AutofitGrid)`
  --autofit-grid-item-size: 40rem;

  ${media('<=tablet')} {
    --autofit-grid-item-size: 30rem;
  }

  ${media('<=phone')} {
    --autofit-grid-item-size: 100%;
  }
`;
