import NextImage from 'next/image';
import React from 'react';
import styled from 'styled-components';
import { Autoplay } from 'swiper';
import { Swiper, SwiperSlide } from 'swiper/react';
import Container from 'components/Container';
import { media } from 'utils/media';

const PARTNER_LOGOS = [
  { name: 'Hospitals & Clinics', imageUrl: '/grid-icons/asset-1.svg' },
  { name: 'Schools & Coaching Centres', imageUrl: '/grid-icons/asset-2.svg' },
  { name: 'Pharmacies', imageUrl: '/grid-icons/asset-3.svg' },
  { name: 'Retail & Inventory', imageUrl: '/grid-icons/asset-4.svg' },
  { name: 'Service Businesses', imageUrl: '/grid-icons/asset-5.svg' },
  { name: 'Growing Indian Businesses', imageUrl: '/grid-icons/asset-6.svg' },
];

export default function Partners() {
  return (
    <PartnersWrapper id="industries">
      <Title>Built for growing Indian businesses</Title>
      <Swiper
        modules={[Autoplay]}
        slidesPerView={6}
        spaceBetween={30}
        loop={true}
        autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false, waitForTransition: false, stopOnLastSlide: false }}
        speed={3000}
        breakpoints={{
          320: { slidesPerView: 2 },
          768: { slidesPerView: 4 },
          1025: { slidesPerView: 6 },
        }}
        className="swiper-wrapper"
      >
        {PARTNER_LOGOS.map((logo) => (
          <SwiperSlide key={logo.name}>
            <NextImage src={logo.imageUrl} alt={logo.name} width={128} height={128} />
            <IndustryName>{logo.name}</IndustryName>
          </SwiperSlide>
        ))}
      </Swiper>
    </PartnersWrapper>
  );
}

const Title = styled.h3`
  font-size: 1.3rem;
  letter-spacing: 0.02em;
  line-height: 0;
  text-transform: uppercase;
  margin-bottom: 2rem;
  text-align: center;
  opacity: 0.8;

  ${media('<=desktop')} {
    line-height: 1.5;
  }
`;

const IndustryName = styled.p`
  margin-top: 1rem;
  font-size: 1.3rem;
  text-align: center;
  font-weight: bold;
`;

const PartnersWrapper = styled(Container)`
  .swiper-wrapper {
    will-change: transform;
    transition-timing-function: linear;
    margin-top: 0.5rem;
    user-select: none;
  }

  .swiper-slide {
    opacity: 0.8;
    transition: opacity 0.2s;

    &:hover {
      opacity: 1;
    }
  }
`;
