import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { render } from '@react-email/render';
import { ReservationNotification } from '@/components/emails/reservation-notification';

const resend = new Resend(process.env.RESEND_API_KEY);

const RECEIVER_EMAIL = 'rayan2003.de@gmail.com';
const RECEIVER_WHATSAPP = '212621528079'; // Format international sans + ni espaces

const serviceLabels: { [key: string]: string } = {
  "table-2": "Table for 2 people",
  "table-4": "Table for 4 people",
  "table-6": "Table for 6 people",
  "table-8": "Table for 8+ people",
  "groupe": "Group reservation",
  "emporter": "Takeaway",
  "information": "Information request",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, service, preferredDate, message } = body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !service || !preferredDate) {
      return NextResponse.json({
        error: "Missing required fields",
        code: "MISSING_FIELDS"
      }, { status: 400 });
    }

    const formattedDate = new Date(preferredDate).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    // 1. Send Email Notification
    let emailSent = false;
    let emailError = null;

    try {
      const emailHtml = await render(ReservationNotification({
        firstName,
        lastName,
        email,
        phone,
        service,
        preferredDate,
        message,
      }));

      const { data, error } = await resend.emails.send({
        from: 'Tacos aTable <onboarding@resend.dev>',
        to: RECEIVER_EMAIL,
        subject: `🌮 New reservation - ${firstName} ${lastName}`,
        html: emailHtml,
      });

      if (error) {
        emailError = error.message;
        console.error('Email error:', error);
      } else {
        emailSent = true;
        console.log('Email sent successfully:', data?.id);
      }
    } catch (error: any) {
      emailError = error.message;
      console.error('Email exception:', error);
    }

    // 2. Generate WhatsApp Link
    const whatsappMessage = `🌮 *NEW RESERVATION - Tacos aTable*

📋 *Customer Details:*
👤 Name: ${firstName} ${lastName}
📧 Email: ${email}
📞 Phone: ${phone}

🍽️ *Reservation Details:*
Type: ${serviceLabels[service] || service}
📅 Date & Time: ${formattedDate}

${message ? `💬 *Message:*\n${message}\n\n` : ''}
⚠️ *Action required:* Contact the customer to confirm the reservation.`;

    const whatsappLink = `https://wa.me/${RECEIVER_WHATSAPP}?text=${encodeURIComponent(whatsappMessage)}`;

    // Return results
    return NextResponse.json({
      success: true,
      email: {
        sent: emailSent,
        error: emailError,
      },
      whatsapp: {
        link: whatsappLink,
        message: 'WhatsApp notification link generated',
      },
    }, { status: 200 });

  } catch (error: any) {
    console.error('Notification error:', error);
    return NextResponse.json({
      error: 'Failed to send notifications: ' + error.message
    }, { status: 500 });
  }
}
