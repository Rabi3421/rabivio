import styled from 'styled-components';
import Accordion from 'components/Accordion';
import SectionTitle from 'components/SectionTitle';

export default function FaqSection() {
  return (
    <Wrapper>
      <SectionTitle>Frequently asked questions</SectionTitle>
      <Accordion title="Can RABIVIO build both my website and software?">
        Yes. RABIVIO can plan and build your business website, mobile app, admin dashboard, portals and business management software.
      </Accordion>
      <Accordion title="Do you provide support after launch?">
        Yes. Monthly maintenance can include updates, fixes, improvements and technical support after your system goes live.
      </Accordion>
      <Accordion title="Is hospital management software available?">
        Yes. RABIVIO provides hospital management software for patients, appointments, doctors, billing, lab, pharmacy and reports.
      </Accordion>
      <Accordion title="Which businesses do you work with?">
        We work with hospitals, clinics, schools, coaching centres, pharmacies, retail shops, inventory businesses, service businesses and
        growing Indian business owners.
      </Accordion>
      <Accordion title="How do we start?">
        Book a free consultation and share your business requirement. We will help you choose the right website, app, dashboard or software
        plan.
      </Accordion>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  margin-top: 15rem;
  & > *:not(:first-child) {
    margin-top: 3rem;
  }
`;
