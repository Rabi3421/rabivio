import { InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import styled from 'styled-components';
import BasicSection from 'components/BasicSection';
import Link from 'components/Link';
import { getAllPosts } from 'utils/postsFetcher';
import Cta from 'views/HomePage/Cta';
import Features from 'views/HomePage/Features';
import FeaturesGallery from 'views/HomePage/FeaturesGallery';
import Hero from 'views/HomePage/Hero';
import Partners from 'views/HomePage/Partners';
import ScrollableBlogPosts from 'views/HomePage/ScrollableBlogPosts';
import Testimonials from 'views/HomePage/Testimonials';

export default function Homepage({ posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>RABIVIO Technologies Private Limited | Websites, Apps, Dashboards & Maintenance</title>
        <meta
          name="description"
          content="RABIVIO Technologies builds and maintains websites, apps, dashboards and business software for hospitals, schools, pharmacies, shops and service businesses."
        />
      </Head>
      <HomepageWrapper>
        <WhiteBackgroundContainer>
          <Hero />
          <Partners />
          <BasicSection
            imageUrl="/demo-illustration-1.svg"
            title="Business owners should not struggle with technology"
            overTitle="simple digital systems"
          >
            <p>
              Many businesses need a website, app, dashboard and software support, but managing different developers and maintenance issues
              becomes difficult. <Link href="/contact">RABIVIO brings everything under one technology partner.</Link>
            </p>
          </BasicSection>
          <BasicSection imageUrl="/demo-illustration-2.svg" title="How we work" overTitle="from plan to monthly support" reversed>
            <p>
              We understand your business workflow, build the right website, app, dashboard or software, help you go live, and then support,
              update and improve your system every month.
            </p>
            <ul>
              <li>Understand your requirement</li>
              <li>Build and launch the digital system</li>
              <li>Maintain and improve it every month</li>
            </ul>
          </BasicSection>
        </WhiteBackgroundContainer>
        <DarkerBackgroundContainer>
          <Cta />
          <FeaturesGallery />
          <Features />
          <Testimonials />
          <ScrollableBlogPosts posts={posts} />
        </DarkerBackgroundContainer>
      </HomepageWrapper>
    </>
  );
}

const HomepageWrapper = styled.div`
  & > :last-child {
    margin-bottom: 15rem;
  }
`;

const DarkerBackgroundContainer = styled.div`
  background: rgb(var(--background));

  & > *:not(:first-child) {
    margin-top: 15rem;
  }
`;

const WhiteBackgroundContainer = styled.div`
  background: rgb(var(--secondBackground));

  & > :last-child {
    padding-bottom: 15rem;
  }

  & > *:not(:first-child) {
    margin-top: 15rem;
  }
`;

export async function getStaticProps() {
  return {
    props: {
      posts: await getAllPosts(),
    },
  };
}
