export async function sendTelegramNotification(data: {
    firstName: string;
    lastName: string;
    phone: string;
    service: string;
    preferredDate: string;
    message?: string;
}) {
    const { firstName, lastName, phone, service, preferredDate, message } = data;

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    // Format the message
    const text = `
🔔 *New Reservation*

👤 *Customer:* ${firstName} ${lastName}
📱 *Phone:* ${phone}
🍽️ *Service:* ${service}
📅 *Date:* ${preferredDate}
${message ? `💬 *Message:* ${message}` : ''}

_Sent from the website_
  `.trim();

    if (!token || !chatId) {
        console.warn('⚠️ Telegram credentials not found. Logging message to console instead.');
        console.log('----------------------------------------');
        console.log('🚀 SENDING TELEGRAM NOTIFICATION');
        console.log('----------------------------------------');
        console.log(text);
        console.log('----------------------------------------');
        return { success: false, error: 'Missing credentials' };
    }

    try {
        const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                chat_id: chatId,
                text: text,
                parse_mode: 'Markdown',
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Failed to send Telegram message:', errorData);
            return { success: false, error: errorData };
        }

        return { success: true };
    } catch (error) {
        console.error('Error sending Telegram message:', error);
        return { success: false, error };
    }
}
