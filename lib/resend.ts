// RAW KIGALI - Resend Email Integration
// Send order confirmations and notifications

import { Resend } from 'resend';
import type { Order, CustomOrder } from '@/types';

const apiKey = process.env.RESEND_API_KEY || '';
const founderEmail = process.env.FOUNDER_EMAIL || 'founder@raw-kigali.com';

const resend = new Resend(apiKey);

export async function sendOrderConfirmationEmail(
  order: Order,
  customerEmail: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Resend] RESEND_API_KEY is not configured');
      return false;
    }

    const itemsList = order.items
      .map(
        (item) =>
          `${item.product.name} (${item.size}, ${item.colorway}) x${item.quantity} - RWF ${item.line_total.toLocaleString()}`
      )
      .join('\n');

    const emailHtml = `
      <h1>Order Confirmation</h1>
      <p>Thank you for your order!</p>
      <p><strong>Order Number:</strong> ${order.order_number}</p>
      <p><strong>Items:</strong></p>
      <pre>${itemsList}</pre>
      <p><strong>Subtotal:</strong> RWF ${order.subtotal.toLocaleString()}</p>
      <p><strong>Delivery Fee:</strong> RWF ${order.delivery_fee.toLocaleString()}</p>
      <p><strong>Total:</strong> RWF ${order.total.toLocaleString()}</p>
      <p><strong>Delivery Address:</strong> ${order.delivery_address.district}, ${order.delivery_address.street}</p>
      <p>We'll send you updates via WhatsApp at ${order.customer_phone}</p>
    `;

    const result = await resend.emails.send({
      from: 'orders@raw-kigali.com',
      to: customerEmail,
      subject: `Order Confirmation - ${order.order_number}`,
      html: emailHtml,
    });

    if (result.error) {
      console.error('[Resend] Email send error:', result.error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Resend] Email send failed:', error);
    return false;
  }
}

export async function sendCustomOrderNotification(
  customOrder: CustomOrder,
  founderEmailAddress?: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Resend] RESEND_API_KEY is not configured');
      return false;
    }

    const email = founderEmailAddress || founderEmail;

    const emailHtml = `
      <h1>New Custom Order Request</h1>
      <p><strong>Name:</strong> ${customOrder.name}</p>
      <p><strong>Phone:</strong> ${customOrder.phone}</p>
      <p><strong>Item Type:</strong> ${customOrder.item_type}</p>
      <p><strong>Description:</strong> ${customOrder.description}</p>
      <p><strong>Timeline:</strong> ${customOrder.timeline}</p>
      <p><strong>Budget Range:</strong> ${customOrder.budget_range}</p>
      <p><strong>Photo:</strong> <a href="${customOrder.photo_url}">View</a></p>
      <p><a href="https://raw-kigali.com/admin/custom-orders/${customOrder.id}">View in Dashboard</a></p>
    `;

    const result = await resend.emails.send({
      from: 'orders@raw-kigali.com',
      to: email,
      subject: `New Custom Order Request - ${customOrder.name}`,
      html: emailHtml,
    });

    if (result.error) {
      console.error('[Resend] Email send error:', result.error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Resend] Email send failed:', error);
    return false;
  }
}

export async function sendWaitlistConfirmationEmail(
  email: string,
  productName: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Resend] RESEND_API_KEY is not configured');
      return false;
    }

    const emailHtml = `
      <h1>You're on the Waitlist!</h1>
      <p>Thanks for joining the waitlist for <strong>${productName}</strong>.</p>
      <p>We'll notify you as soon as it's back in stock or available for pre-order.</p>
      <p>Stay tuned!</p>
    `;

    const result = await resend.emails.send({
      from: 'orders@raw-kigali.com',
      to: email,
      subject: `Waitlist Confirmation - ${productName}`,
      html: emailHtml,
    });

    if (result.error) {
      console.error('[Resend] Email send error:', result.error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Resend] Email send failed:', error);
    return false;
  }
}

export async function sendContactFormEmail(
  name: string,
  email: string,
  phone: string,
  message: string,
  founderEmailAddress?: string
): Promise<boolean> {
  try {
    if (!apiKey) {
      console.warn('[Resend] RESEND_API_KEY is not configured');
      return false;
    }

    const founderAddr = founderEmailAddress || founderEmail;

    const emailHtml = `
      <h1>New Contact Form Submission</h1>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, '<br>')}</p>
    `;

    const result = await resend.emails.send({
      from: 'contact@raw-kigali.com',
      to: founderAddr,
      subject: `New Contact Form Submission - ${name}`,
      html: emailHtml,
    });

    if (result.error) {
      console.error('[Resend] Email send error:', result.error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('[Resend] Email send failed:', error);
    return false;
  }
}
