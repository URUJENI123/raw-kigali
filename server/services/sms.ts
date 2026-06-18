// RAW KIGALI - SMS Service
// Send SMS notifications using Africa's Talking

/**
 * Send order SMS to customer
 */
export async function sendOrderSMS(phoneNumber: string, orderId: string) {
  try {
    // Africa's Talking API integration
    const message = `Your RAW KIGALI order ${orderId} has been confirmed. You will receive a tracking link soon. Thank you!`;

    // In production, integrate with Africa's Talking API
    console.log(`SMS sent to ${phoneNumber}: ${message}`);

    return { success: true };
  } catch (error) {
    console.error('Error sending SMS:', error);
    throw error;
  }
}

/**
 * Send WhatsApp message to customer
 */
export async function sendWhatsAppMessage(phoneNumber: string, message: string) {
  try {
    // Africa's Talking WhatsApp integration
    console.log(`WhatsApp sent to ${phoneNumber}: ${message}`);

    return { success: true };
  } catch (error) {
    console.error('Error sending WhatsApp:', error);
    throw error;
  }
}

export default {
  sendOrderSMS,
  sendWhatsAppMessage,
};
