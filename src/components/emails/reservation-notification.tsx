import {
  Html,
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Section,
  Text,
  Row,
  Column,
} from '@react-email/components';

interface ReservationNotificationProps {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  preferredDate: string;
  message?: string;
}

const serviceLabels: { [key: string]: string } = {
  "table-2": "Table for 2 people",
  "table-4": "Table for 4 people",
  "table-6": "Table for 6 people",
  "table-8": "Table for 8+ people",
  "groupe": "Group reservation",
  "emporter": "Takeaway",
  "information": "Information request",
};

export const ReservationNotification = ({
  firstName,
  lastName,
  email,
  phone,
  service,
  preferredDate,
  message,
}: ReservationNotificationProps) => {
  const formattedDate = new Date(preferredDate).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Html>
      <Head />
      <Body style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f5f5f5' }}>
        <Container style={{ margin: '0 auto', padding: '20px', maxWidth: '600px' }}>
          <Section style={{ backgroundColor: '#ffffff', padding: '30px', borderRadius: '8px' }}>
            <Heading as="h1" style={{ color: '#ea580c', marginBottom: '20px', fontSize: '24px' }}>
              命 New Reservation - Tacos aTable
            </Heading>

            <Text style={{ fontSize: '16px', lineHeight: '1.5', marginBottom: '20px' }}>
              A new reservation has just been made on your website.
            </Text>

            <Hr style={{ borderColor: '#e5e5e5', margin: '20px 0' }} />

            <Section style={{ marginBottom: '20px' }}>
              <Heading as="h2" style={{ fontSize: '18px', color: '#333', marginBottom: '15px' }}>
                📋 Reservation Details
              </Heading>

              <Row style={{ marginBottom: '10px' }}>
                <Column>
                  <Text style={{ margin: '5px 0', color: '#666' }}>
                    <strong style={{ color: '#000' }}>Full Name:</strong> {firstName} {lastName}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginBottom: '10px' }}>
                <Column>
                  <Text style={{ margin: '5px 0', color: '#666' }}>
                    <strong style={{ color: '#000' }}>Email:</strong> {email}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginBottom: '10px' }}>
                <Column>
                  <Text style={{ margin: '5px 0', color: '#666' }}>
                    <strong style={{ color: '#000' }}>Phone:</strong> {phone}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginBottom: '10px' }}>
                <Column>
                  <Text style={{ margin: '5px 0', color: '#666' }}>
                    <strong style={{ color: '#000' }}>Reservation type:</strong> {serviceLabels[service] || service}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginBottom: '10px' }}>
                <Column>
                  <Text style={{ margin: '5px 0', color: '#666' }}>
                    <strong style={{ color: '#000' }}>Desired date & time:</strong> {formattedDate}
                  </Text>
                </Column>
              </Row>

              {message && (
                <Row style={{ marginBottom: '10px' }}>
                  <Column>
                    <Text style={{ margin: '5px 0', color: '#666' }}>
                      <strong style={{ color: '#000' }}>Message:</strong>
                    </Text>
                    <Text style={{ margin: '5px 0', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '4px', color: '#666' }}>
                      {message}
                    </Text>
                  </Column>
                </Row>
              )}
            </Section>

            <Hr style={{ borderColor: '#e5e5e5', margin: '20px 0' }} />

            <Text style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
              💡 <strong>Action required:</strong> Please contact the customer quickly to confirm the reservation.
            </Text>

            <Text style={{ fontSize: '12px', color: '#999', marginTop: '20px', borderTop: '1px solid #e5e5e5', paddingTop: '20px' }}>
              This notification was generated automatically by the Tacos aTable reservation system.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
};
