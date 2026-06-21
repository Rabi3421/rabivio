import styled from 'styled-components';
import Page from 'components/Page';
import RichText from 'components/RichText';

export default function CookiesPolicyPage() {
  return (
    <Page title="Cookies Policy">
      <PolicyContainer>
        <RichText>
          <p>
            RABIVIO Technologies Private Limited may use cookies or similar technologies to keep the website working, understand basic
            website usage and improve the visitor experience.
          </p>
          <h2>What cookies do</h2>
          <p>
            Cookies are small files stored by your browser. They can help remember preferences, support analytics and improve website
            performance.
          </p>
          <h2>Your choice</h2>
          <p>
            You can control or delete cookies from your browser settings. Some website features may not work properly if cookies are
            disabled.
          </p>
          <h2>Contact</h2>
          <p>For cookie-related questions, contact RABIVIO Technologies Private Limited from the contact page.</p>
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
