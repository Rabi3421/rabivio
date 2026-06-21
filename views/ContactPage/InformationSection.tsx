import styled from 'styled-components';

export default function InformationSection() {
  return (
    <Wrapper>
      <h3>Let's build your business digital system</h3>
      <p>
        Tell us about your business. We will help you plan the right website, app, dashboard or software solution.
      </p>
      <p>
        <span>Phone:</span> placeholder
      </p>
      <p>
        <span>WhatsApp:</span> placeholder
      </p>
      <p>
        <span>Email:</span> placeholder
      </p>
      <p>
        <span>Location:</span> Odisha, India
      </p>
      <p>
        <span>Working Hours:</span> Monday to Saturday, 9:00 AM to 8:00 PM
      </p>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  flex: 1;
  margin-right: 3rem;
  margin-bottom: 3rem;

  h3 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
  }

  p {
    font-weight: normal;
    font-size: 1.6rem;
    color: rgba(var(--text), 0.7);
    margin-bottom: 1rem;
  }

  span {
    opacity: 1;
    color: rgba(var(--text), 1);
  }
`;
