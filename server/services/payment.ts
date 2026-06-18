// RAW KIGALI - Payment Service
// Flutterwave payment processing

import { ENV } from '../_core/env';

interface PaymentInitRequest {
  amount: number;
  customer_email: string;
  customer_name: string;
  customer_phone: string;
  order_id: string;
  payment_method: 'mtn' | 'airtel' | 'card';
}

/**
 * Initialize Flutterwave payment
 */
export async function initializePayment(data: PaymentInitRequest) {
  try {
    if (!ENV.flutterwave_secret_key) {
      throw new Error('Flutterwave secret key not configured');
    }

    const response = await fetch('https://api.flutterwave.com/v3/charges', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${ENV.flutterwave_secret_key}`,
      },
      body: JSON.stringify({
        amount: data.amount,
        currency: 'RWF',
        customer: {
          email: data.customer_email,
          name: data.customer_name,
          phonenumber: data.customer_phone,
        },
        tx_ref: data.order_id,
        redirect_url: `${process.env.VITE_APP_URL}/payment-callback`,
        customizations: {
          title: 'RAW KIGALI',
          description: `Order ${data.order_id}`,
          logo: `${process.env.VITE_APP_URL}/logo.png`,
        },
        payment_type: getFlutterwavePaymentType(data.payment_method),
      }),
    });

    if (!response.ok) {
      throw new Error(`Flutterwave error: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error initializing payment:', error);
    throw error;
  }
}

/**
 * Verify Flutterwave payment
 */
export async function verifyPayment(transactionId: string) {
  try {
    if (!ENV.flutterwave_secret_key) {
      throw new Error('Flutterwave secret key not configured');
    }

    const response = await fetch(
      `https://api.flutterwave.com/v3/transactions/${transactionId}/verify`,
      {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${ENV.flutterwave_secret_key}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Flutterwave error: ${response.statusText}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error('Error verifying payment:', error);
    throw error;
  }
}

/**
 * Map payment method to Flutterwave type
 */
function getFlutterwavePaymentType(method: string): string {
  const mapping: Record<string, string> = {
    mtn: 'mobilemoneyug',
    airtel: 'airtelmoneyug',
    card: 'card',
  };
  return mapping[method] || 'card';
}

export default {
  initializePayment,
  verifyPayment,
};
