import { useState } from 'react';
import { useForm } from 'react-hook-form';
import styled from 'styled-components';
import Button from 'components/Button';
import Input from 'components/Input';
import { media } from 'utils/media';
import MailSentState from '../../components/MailSentState';

interface EmailPayload {
  name: string;
  businessName: string;
  phone: string;
  email: string;
  businessType: string;
  requirement: string;
  description: string;
}

export default function FormSection() {
  const [hasSuccessfullySentMail, setHasSuccessfullySentMail] = useState(false);
  const [hasErrored, setHasErrored] = useState(false);
  const { register, handleSubmit, formState } = useForm();
  const { isSubmitSuccessful, isSubmitting, isSubmitted, errors } = formState;

  async function onSubmit(payload: EmailPayload) {
    try {
      const res = await fetch('/api/sendEmail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subject: 'Email from contact form', ...payload }),
      });

      if (res.status !== 204) {
        setHasErrored(true);
      }
    } catch {
      setHasErrored(true);
      return;
    }

    setHasSuccessfullySentMail(true);
  }

  const isSent = isSubmitSuccessful && isSubmitted;
  const isDisabled = isSubmitting || isSent;
  const isSubmitDisabled = Object.keys(errors).length > 0 || isDisabled;

  if (hasSuccessfullySentMail) {
    return <MailSentState />;
  }

  return (
    <Wrapper>
      <Form onSubmit={handleSubmit(onSubmit)}>
        {hasErrored && <ErrorMessage>Couldn&apos;t send email. Please try again.</ErrorMessage>}
        <InputGroup>
          <InputStack>
            {errors.name && <ErrorMessage>Name is required</ErrorMessage>}
            <Input placeholder="Full Name" id="name" disabled={isDisabled} {...register('name', { required: true })} />
          </InputStack>
          <InputStack>
            {errors.businessName && <ErrorMessage>Business name is required</ErrorMessage>}
            <Input placeholder="Business Name" id="businessName" disabled={isDisabled} {...register('businessName', { required: true })} />
          </InputStack>
        </InputGroup>
        <InputGroup>
          <InputStack>
            {errors.phone && <ErrorMessage>Phone number is required</ErrorMessage>}
            <Input placeholder="Phone Number" id="phone" disabled={isDisabled} {...register('phone', { required: true })} />
          </InputStack>
          <InputStack>
            {errors.email && <ErrorMessage>Email is required</ErrorMessage>}
            <Input placeholder="Email" id="email" disabled={isDisabled} {...register('email', { required: true })} />
          </InputStack>
        </InputGroup>
        <InputGroup>
          <InputStack>
            {errors.businessType && <ErrorMessage>Business type is required</ErrorMessage>}
            <Select as="select" id="businessType" disabled={isDisabled} {...register('businessType', { required: true })}>
              <option value="">Business Type</option>
              <option value="Hospital/Clinic">Hospital/Clinic</option>
              <option value="School/Coaching">School/Coaching</option>
              <option value="Pharmacy">Pharmacy</option>
              <option value="Retail/Inventory">Retail/Inventory</option>
              <option value="Service Business">Service Business</option>
              <option value="Other">Other</option>
            </Select>
          </InputStack>
          <InputStack>
            {errors.requirement && <ErrorMessage>Requirement is required</ErrorMessage>}
            <Select as="select" id="requirement" disabled={isDisabled} {...register('requirement', { required: true })}>
              <option value="">What Do You Need?</option>
              <option value="Website">Website</option>
              <option value="Mobile App">Mobile App</option>
              <option value="Admin Dashboard">Admin Dashboard</option>
              <option value="Hospital Software">Hospital Software</option>
              <option value="Maintenance Support">Maintenance Support</option>
              <option value="Complete Digital System">Complete Digital System</option>
            </Select>
          </InputStack>
        </InputGroup>
        <InputStack>
          {errors.description && <ErrorMessage>Description is required</ErrorMessage>}
          <Textarea
            as="textarea"
            placeholder="Message"
            id="description"
            disabled={isDisabled}
            {...register('description', { required: true })}
          />
        </InputStack>
        <Button as="button" type="submit" disabled={isSubmitDisabled}>
          Send Message
        </Button>
      </Form>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  flex: 2;
`;

const Form = styled.form`
  & > * {
    margin-bottom: 2rem;
  }
`;

const InputGroup = styled.div`
  display: flex;
  align-items: center;

  & > *:first-child {
    margin-right: 2rem;
  }

  & > * {
    flex: 1;
  }

  ${media('<=tablet')} {
    flex-direction: column;
    & > *:first-child {
      margin-right: 0rem;
      margin-bottom: 2rem;
    }
  }
`;

const InputStack = styled.div`
  display: flex;
  flex-direction: column;

  & > *:not(:first-child) {
    margin-top: 0.5rem;
  }
`;

const ErrorMessage = styled.p`
  color: rgb(var(--errorColor));
  font-size: 1.5rem;
`;

const Textarea = styled(Input)`
  width: 100%;
  min-height: 20rem;
`;

const Select = styled(Input)`
  width: 100%;
`;
