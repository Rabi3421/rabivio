import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function TermsAndConditionsPage() {
  return (
    <Page title="Terms & Conditions">
      <TermsContainer>
        <RichText>
          <p>
            These terms describe the basic conditions for using the RABIVIO Technologies Private Limited website and contacting us for
            websites, apps, dashboards, business software and maintenance support.
          </p>
          <h2>Website use</h2>
          <p>
            The information on this website is provided for general business enquiry purposes. Service scope, timelines, pricing and support
            terms are confirmed separately for each project.
          </p>
          <h2>Service enquiries</h2>
          <p>
            Submitting a form or contacting us does not create a service agreement. A project begins only after requirements, commercials and
            responsibilities are agreed.
          </p>
          <h2>Contact</h2>
          <p>For questions about these terms, contact RABIVIO Technologies Private Limited from the contact page.</p>
        </RichText>
      </TermsContainer>
    </Page>
  );
}

const TermsContainer = styled.div`
  max-width: 90rem;
  margin: auto;
  overflow-x: auto;
`;
