// RAW KIGALI - Africa's Talking Integration
// SMS and WhatsApp notifications for orders and updates

import type { Order } from '@/types';

const apiKey = process.env.AFRICAS_TALKING_API_KEY || '';
const username = process.env.AFRICAS_TALKING_USERNAME || 'sandbox';

const AT_API_URL = 'https://api.sandbox.africastalking.com/version1';

export interface SMSResponse {
  SMSMessageData: {
    Message: string;
    Recipients: Array<{
      statusCode: number;
      number: string;
      status: string;
      cost: string;
      messageId: string;
    }>;
  };
}

// Send SMS notification
export async function sendSMS(
  phoneNumber: string,
  message: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Africa\'s Talking] AFRICAS_TALKING_API_KEY is not configured');
      return false;
    }

    const response = await fetch(`${AT_API_URL}/messaging`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
        apiKey,
      },
      body: new URLSearchParams({
        username,
        to: phoneNumber,
        message,
      }).toString(),
    });

    const data = (await response.json()) as SMSResponse;

    if (!response.ok || !data.SMSMessageData) {
      console.error('[Africa\'s Talking] SMS send error:', data);
      return false;
    }

    const recipient = data.SMSMessageData.Recipients[0];
    if (recipient?.statusCode !== 101) {
      console.error('[Africa\'s Talking] SMS delivery failed:', recipient?.status);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Africa\'s Talking] SMS send failed:', error);
    return false;
  }
}

// Send WhatsApp notification
export async function sendWhatsApp(
  phoneNumber: string,
  message: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Africa\'s Talking] AFRICAS_TALKING_API_KEY is not configured');
      return false;
    }

    const response = await fetch(`${AT_API_URL}/messaging`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
        apiKey,
      },
      body: new URLSearchParams({
        username,
        to: phoneNumber,
        message,
        channel: 'WhatsApp',
      }).toString(),
    });

    const data = (await response.json()) as SMSResponse;

    if (!response.ok || !data.SMSMessageData) {
      console.error('[Africa\'s Talking] WhatsApp send error:', data);
      return false;
    }

    const recipient = data.SMSMessageData.Recipients[0];
    if (recipient?.statusCode !== 101) {
      console.error('[Africa\'s Talking] WhatsApp delivery failed:', recipient?.status);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Africa\'s Talking] WhatsApp send failed:', error);
    return false;
  }
}

// Send order confirmation via WhatsApp
export async function sendOrderConfirmationWhatsApp(
  order: Order
): Promise<boolean> {
  const message = `
RAW KIGALI - Order Confirmation

Order: ${order.order_number}
Total: RWF ${order.total.toLocaleString()}

Items:
${order.items.map((item) => `• ${item.product.name} (${item.size}) x${item.quantity}`).join('\n')}

Delivery to: ${order.delivery_address.district}

We'll keep you updated on your order status.
  `.trim();

  return sendWhatsApp(order.customer_phone, message);
}

// Send custom order received notification
export async function sendCustomOrderReceivedWhatsApp(
  phoneNumber: string,
  name: string
): Promise<boolean> {
  const message = `
Hi ${name}!

We received your custom order request. Our team will review it and get back to you soon.

Thanks for choosing RAW KIGALI!
  `.trim();

  return sendWhatsApp(phoneNumber, message);
}

// Send waitlist confirmation via WhatsApp
export async function sendWaitlistConfirmationWhatsApp(
  phoneNumber: string,
  productName: string
): Promise<boolean> {
  const message = `
You're on the RAW KIGALI waitlist for ${productName}!

We'll notify you as soon as it's available.

Stay tuned!
  `.trim();

  return sendWhatsApp(phoneNumber, message);
}
