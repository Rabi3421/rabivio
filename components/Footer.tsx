import NextLink from 'next/link';
import { FacebookIcon, LinkedinIcon, TwitterIcon } from 'react-share';
import styled from 'styled-components';
import Container from 'components/Container';
import { media } from 'utils/media';

type SingleFooterListItem = { title: string; href: string };
type FooterListItems = SingleFooterListItem[];
type SingleFooterList = { title: string; items: FooterListItems };
type FooterItems = SingleFooterList[];

const footerItems: FooterItems = [
  {
    title: 'RABIVIO Technologies Private Limited',
    items: [
      { title: 'Business Software Made Simple', href: '/' },
      { title: 'We build and maintain websites, apps, dashboards and business software for growing businesses.', href: '/' },
    ],
  },
  {
    title: 'Services',
    items: [
      { title: 'Website Development', href: '/features' },
      { title: 'Mobile App Development', href: '/features' },
      { title: 'Dashboard Development', href: '/features' },
      { title: 'Maintenance & Support', href: '/features' },
      { title: 'Hospital Management Software', href: '/hospital-software' },
    ],
  },
  {
    title: 'Industries',
    items: [
      { title: 'Hospitals & Clinics', href: '/#industries' },
      { title: 'Schools & Coaching Centres', href: '/#industries' },
      { title: 'Pharmacies', href: '/#industries' },
      { title: 'Retail & Inventory', href: '/#industries' },
      { title: 'Service Businesses', href: '/#industries' },
    ],
  },
  {
    title: 'Contact',
    items: [
      { title: 'Phone: placeholder', href: '/contact' },
      { title: 'WhatsApp: placeholder', href: 'https://wa.me/' },
      { title: 'Email: placeholder', href: '/contact' },
      { title: 'Location: Odisha, India', href: '/contact' },
      { title: 'Monday to Saturday, 9:00 AM to 8:00 PM', href: '/contact' },
    ],
  },
  {
    title: 'Company Links',
    items: [
      { title: 'About Us', href: '/' },
      { title: 'Services', href: '/features' },
      { title: 'Industries', href: '/#industries' },
      { title: 'Contact', href: '/contact' },
      { title: 'Privacy Policy', href: '/privacy-policy' },
      { title: 'Terms & Conditions', href: '/terms-and-conditions' },
    ],
  },
];

export default function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <ListContainer>
          {footerItems.map((singleItem) => (
            <FooterList key={singleItem.title} {...singleItem} />
          ))}
        </ListContainer>
        <BottomBar>
          <ShareBar>
            <NextLink href="#!" passHref>
              <a>
                <TwitterIcon size={50} round={true} />
              </a>
            </NextLink>

            <NextLink href="#!" passHref>
              <a>
                <FacebookIcon size={50} round={true} />
              </a>
            </NextLink>

            <NextLink href="#!" passHref>
              <a>
                <LinkedinIcon size={50} round={true} />
              </a>
            </NextLink>
          </ShareBar>
          <Copyright>&copy; 2026 RABIVIO Technologies Private Limited. All rights reserved.</Copyright>
        </BottomBar>
      </Container>
    </FooterWrapper>
  );
}

function FooterList({ title, items }: SingleFooterList) {
  return (
    <ListWrapper>
      <ListHeader>{title}</ListHeader>
      {items.map((singleItem) => (
        <ListItem key={singleItem.href} {...singleItem} />
      ))}
    </ListWrapper>
  );
}

function ListItem({ title, href }: SingleFooterListItem) {
  return (
    <ListItemWrapper>
      <NextLink href={href} passHref>
        <a>{title}</a>
      </NextLink>
    </ListItemWrapper>
  );
}

const FooterWrapper = styled.div`
  padding-top: 10rem;
  padding-bottom: 4rem;
  background: rgb(var(--secondary));
  color: rgb(var(--textSecondary));
`;

const ListContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: space-between;
`;

const ListHeader = styled.p`
  font-weight: bold;
  font-size: 2.25rem;
  margin-bottom: 2.5rem;
`;

const ListWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5rem;
  margin-right: 5rem;

  & > *:not(:first-child) {
    margin-top: 1rem;
  }

  ${media('<=tablet')} {
    flex: 0 40%;
    margin-right: 1.5rem;
  }

  ${media('<=phone')} {
    flex: 0 100%;
    margin-right: 0rem;
  }
`;

const ListItemWrapper = styled.p`
  font-size: 1.6rem;

  a {
    text-decoration: none;
    color: rgba(var(--textSecondary), 0.75);
  }
`;

const ShareBar = styled.div`
  & > *:not(:first-child) {
    margin-left: 1rem;
  }
`;

const Copyright = styled.p`
  font-size: 1.5rem;
  margin-top: 0.5rem;
`;

const BottomBar = styled.div`
  margin-top: 6rem;
  display: flex;
  justify-content: space-between;
  align-items: center;

  ${media('<=tablet')} {
    flex-direction: column;
  }
`;
