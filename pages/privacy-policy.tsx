import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function PrivacyPolicyPage() {
  return (
    <Page title="Privacy Policy">
      <PolicyContainer>
        <RichText>
          <p>
            RABIVIO Technologies Private Limited respects your privacy. This page explains how we may collect and use information when you
            contact us, submit a form, request a consultation or use our website.
          </p>
          <h2>Information we collect</h2>
          <p>
            We may collect your name, business name, phone number, email address, business type, requirement details and any message you
            choose to share with us.
          </p>
          <h2>How we use information</h2>
          <p>
            We use this information to respond to enquiries, plan website, app, dashboard or software solutions, provide support and improve
            our services.
          </p>
          <h2>Sharing</h2>
          <p>
            We do not sell your personal information. We may share limited information only when required to deliver a service, comply with
            law or protect our business.
          </p>
          <h2>Contact</h2>
          <p>For privacy questions, contact RABIVIO Technologies Private Limited from the contact page.</p>
        </RichText>
      </PolicyContainer>
    </Page>
  );
}

const PolicyContainer = styled.div`
  max-width: 90rem;
  margin: auto;
  overflow-x: auto;
`;
