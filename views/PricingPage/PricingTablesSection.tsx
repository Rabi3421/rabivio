import React from 'react';
import styled from 'styled-components';
import AutofitGrid from 'components/AutofitGrid';
import PricingCard from 'components/PricingCard';
import SectionTitle from 'components/SectionTitle';

export default function PricingTablesSection() {
  return (
    <Wrapper>
      <SectionTitle>Flexible monthly support options</SectionTitle>
      <AutofitGrid>
        <PricingCard
          title="Website Care"
          description="For business website updates and support"
          benefits={['Website updates', 'Basic fixes', 'WhatsApp CTA support', 'Monthly check-in']}
        >
          Custom<span>/month</span>
        </PricingCard>
        <PricingCard
          title="Business System"
          description="For apps, dashboards and daily operations"
          benefits={['Dashboard support', 'Workflow improvements', 'Bug fixes', 'Reports support', 'Priority updates']}
          isOutlined
        >
          Custom<span>/month</span>
        </PricingCard>
        <PricingCard
          title="Complete Support"
          description="For growing businesses with multiple systems"
          benefits={[
            'Website maintenance',
            'App maintenance',
            'Dashboard support',
            'Software improvements',
            'Long-term technical partner',
          ]}
        >
          Custom<span>/month</span>
        </PricingCard>
      </AutofitGrid>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  & > *:not(:first-child) {
    margin-top: 8rem;
  }
`;
