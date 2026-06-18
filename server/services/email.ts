// RAW KIGALI - Email Service
// Send email notifications using Resend

import { ENV } from '../_core/env';

interface Order {
  id: string;
  customer_name: string;
  customer_phone: string;
  customer_email?: string;
  delivery_address: string;
  items: any[];
  total: number;
  created_at: string;
}

/**
 * Send order notification to founder
 */
export async function sendOrderNotification(order: Order) {
  try {
    if (!ENV.resendApiKey) {
      console.warn('Resend API key not configured');
      return;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ENV.resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'noreply@raw-kigali.com',
        to: ENV.founderEmail,
        subject: `New Order: ${order.id}`,
        html: `
          <h2>New Order Received</h2>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Customer:</strong> ${order.customer_name}</p>
          <p><strong>Phone:</strong> ${order.customer_phone}</p>
          <p><strong>Email:</strong> ${order.customer_email || 'Not provided'}</p>
          <p><strong>Delivery Address:</strong> ${order.delivery_address}</p>
          <p><strong>Total:</strong> RWF ${order.total.toLocaleString()}</p>
          <p><strong>Items:</strong> ${order.items.length}</p>
          <p><strong>Date:</strong> ${new Date(order.created_at).toLocaleString()}</p>
        `,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.statusText}`);
    }

    console.log('Order notification sent to founder');
  } catch (error) {
    console.error('Error sending order notification:', error);
    throw error;
  }
}

/**
 * Send order confirmation to customer
 */
export async function sendOrderConfirmation(order: Order) {
  try {
    if (!order.customer_email || !ENV.resendApiKey) {
      console.warn('Customer email or Resend API key not configured');
      return;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ENV.resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'noreply@raw-kigali.com',
        to: order.customer_email,
        subject: `Order Confirmed: ${order.id}`,
        html: `
          <h2>Order Confirmed</h2>
          <p>Thank you for your purchase, ${order.customer_name}!</p>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Total:</strong> RWF ${order.total.toLocaleString()}</p>
          <p>You will receive a tracking link via SMS once your order ships.</p>
          <p>Estimated delivery: 2-3 days</p>
        `,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.statusText}`);
    }

    console.log('Order confirmation sent to customer');
  } catch (error) {
    console.error('Error sending order confirmation:', error);
    throw error;
  }
}

/**
 * Send contact form notification to founder
 */
export async function sendContactNotification(contact: any) {
  try {
    if (!ENV.resendApiKey) {
      console.warn('Resend API key not configured');
      return;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ENV.resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'noreply@raw-kigali.com',
        to: ENV.founderEmail,
        subject: `New Contact: ${contact.subject}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${contact.name}</p>
          <p><strong>Email:</strong> ${contact.email}</p>
          <p><strong>Phone:</strong> ${contact.phone || 'Not provided'}</p>
          <p><strong>Subject:</strong> ${contact.subject}</p>
          <p><strong>Message:</strong></p>
          <p>${contact.message.replace(/\n/g, '<br>')}</p>
        `,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.statusText}`);
    }

    console.log('Contact notification sent to founder');
  } catch (error) {
    console.error('Error sending contact notification:', error);
    throw error;
  }
}

/**
 * Send custom order notification to founder
 */
export async function sendCustomOrderNotification(customOrder: any) {
  try {
    if (!ENV.resendApiKey) {
      console.warn('Resend API key not configured');
      return;
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ENV.resendApiKey}`,
      },
      body: JSON.stringify({
        from: 'noreply@raw-kigali.com',
        to: ENV.founderEmail,
        subject: `New Custom Order: ${customOrder.item_type}`,
        html: `
          <h2>New Custom Order Request</h2>
          <p><strong>ID:</strong> ${customOrder.id}</p>
          <p><strong>Customer:</strong> ${customOrder.name}</p>
          <p><strong>Phone:</strong> ${customOrder.phone}</p>
          <p><strong>Item Type:</strong> ${customOrder.item_type}</p>
          <p><strong>Description:</strong></p>
          <p>${customOrder.description.replace(/\n/g, '<br>')}</p>
          <p><strong>Timeline:</strong> ${customOrder.timeline || 'Not specified'}</p>
          <p><strong>Budget:</strong> ${customOrder.budget || 'Not specified'}</p>
          <p><strong>Date:</strong> ${new Date(customOrder.created_at).toLocaleString()}</p>
        `,
      }),
    });

    if (!response.ok) {
      throw new Error(`Resend API error: ${response.statusText}`);
    }

    console.log('Custom order notification sent to founder');
  } catch (error) {
    console.error('Error sending custom order notification:', error);
    throw error;
  }
}

export default {
  sendOrderNotification,
  sendOrderConfirmation,
  sendContactNotification,
  sendCustomOrderNotification,
};
