// RAW KIGALI - Flutterwave Payment Integration
// Payment initialization and webhook verification

import crypto from 'crypto';
import type { FlutterWavePaymentRequest, FlutterWaveWebhookPayload } from '@/types';

const publicKey = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY || '';
const secretKey = process.env.FLUTTERWAVE_SECRET_KEY || '';
const webhookSecret = process.env.FLUTTERWAVE_WEBHOOK_SECRET || '';

const FLUTTERWAVE_API_URL = 'https://api.flutterwave.com/v3';

export interface InitiatePaymentResponse {
  status: string;
  message: string;
  data?: {
    link: string;
  };
}

// Initiate payment with Flutterwave
export async function initiateFlutterWavePayment(
  payload: FlutterWavePaymentRequest
): Promise<InitiatePaymentResponse> {
  try {
    if (!secretKey) {
      throw new Error('FLUTTERWAVE_SECRET_KEY is not configured');
    }

    const response = await fetch(`${FLUTTERWAVE_API_URL}/payments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${secretKey}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('[Flutterwave] Payment initiation failed:', data);
      return {
        status: 'error',
        message: data.message || 'Payment initiation failed',
      };
    }

    return {
      status: 'success',
      message: 'Payment link generated',
      data: {
        link: data.data.link,
      },
    };
  } catch (error) {
    console.error('[Flutterwave] Payment initiation error:', error);
    return {
      status: 'error',
      message: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

// Verify Flutterwave webhook signature
export function verifyFlutterWaveWebhook(
  payload: string,
  signature: string
): boolean {
  try {
    if (!webhookSecret) {
      console.warn('[Flutterwave] FLUTTERWAVE_WEBHOOK_SECRET is not configured');
      return false;
    }

    const hash = crypto
      .createHmac('sha256', webhookSecret)
      .update(payload)
      .digest('hex');

    return hash === signature;
  } catch (error) {
    console.error('[Flutterwave] Webhook verification error:', error);
    return false;
  }
}

// Verify payment status with Flutterwave API
export async function verifyFlutterWavePayment(
  transactionId: string
): Promise<{ status: string; data?: Record<string, unknown> }> {
  try {
    if (!secretKey) {
      throw new Error('FLUTTERWAVE_SECRET_KEY is not configured');
    }

    const response = await fetch(
      `${FLUTTERWAVE_API_URL}/transactions/${transactionId}/verify`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${secretKey}`,
        },
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('[Flutterwave] Payment verification failed:', data);
      return {
        status: 'error',
      };
    }

    return {
      status: data.status,
      data: data.data,
    };
  } catch (error) {
    console.error('[Flutterwave] Payment verification error:', error);
    return {
      status: 'error',
    };
  }
}

// Generate payment reference
export function generatePaymentReference(): string {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `DN-${timestamp}-${random}`.toUpperCase();
}

// Create Flutterwave payment payload
export function createFlutterWavePayload(
  orderNumber: string,
  amount: number,
  customerName: string,
  customerPhone: string,
  customerEmail: string
): FlutterWavePaymentRequest {
  return {
    tx_ref: generatePaymentReference(),
    amount,
    currency: 'RWF',
    customer: {
      email: customerEmail,
      phonenumber: customerPhone,
      name: customerName,
    },
    customizations: {
      title: 'RAW KIGALI',
      description: `Order ${orderNumber}`,
      logo: 'https://raw-kigali.com/logo.png', // Update with actual logo URL
    },
  };
}
