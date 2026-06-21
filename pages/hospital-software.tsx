import NextLink from 'next/link';
import styled from 'styled-components';
import AutofitGrid from 'components/AutofitGrid';
import BasicCard from 'components/BasicCard';
import Button from 'components/Button';
import Page from 'components/Page';
import { media } from 'utils/media';

const MODULES = [
  { imageUrl: '/grid-icons/asset-1.svg', title: 'Reception & Front Desk', description: 'Manage walk-ins, registrations and front desk workflow.' },
  { imageUrl: '/grid-icons/asset-2.svg', title: 'Patient Management', description: 'Keep patient records, visits and treatment history organized.' },
  { imageUrl: '/grid-icons/asset-3.svg', title: 'Appointment Queue', description: 'Handle appointments, queues and doctor schedules.' },
  { imageUrl: '/grid-icons/asset-4.svg', title: 'Doctor Dashboard', description: 'Give doctors a simple view of patients, notes and visits.' },
  { imageUrl: '/grid-icons/asset-5.svg', title: 'Billing & Receipts', description: 'Create bills, receipts and payment records quickly.' },
  { imageUrl: '/grid-icons/asset-6.svg', title: 'Lab Orders & Reports', description: 'Track lab orders, reports and patient test details.' },
  { imageUrl: '/grid-icons/asset-7.svg', title: 'Pharmacy Stock & Sales', description: 'Manage medicine stock, sales and pharmacy billing.' },
  { imageUrl: '/grid-icons/asset-8.svg', title: 'Owner Reports', description: 'Review daily revenue, activity and business reports.' },
  { imageUrl: '/grid-icons/asset-9.svg', title: 'Role-Based Access', description: 'Control access for owners, doctors, reception, lab and pharmacy staff.' },
];

export default function HospitalSoftwarePage() {
  return (
    <Page
      title="Hospital Management Software for Clinics & Hospitals"
      seoTitle="Hospital Management Software | RABIVIO Technologies"
      description="Manage patients, appointments, doctors, billing, lab, pharmacy and reports from one simple platform."
    >
      <Wrapper>
        <CustomAutofitGrid>
          {MODULES.map((singleModule) => (
            <BasicCard key={singleModule.title} {...singleModule} />
          ))}
        </CustomAutofitGrid>
        <NextLink href="/contact" passHref>
          <Button>
            View Hospital Software <span>&rarr;</span>
          </Button>
        </NextLink>
      </Wrapper>
    </Page>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  & > *:not(:first-child) {
    margin-top: 8rem;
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
