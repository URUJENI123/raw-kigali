// RAW KIGALI - Order Summary Component
// Display order summary with items and totals

import { formatPrice } from '@/lib/utils';
import type { CartItem } from '@/types';

interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  deliveryFee?: number;
  tax?: number;
  discount?: number;
}

export function OrderSummary({
  items,
  subtotal,
  deliveryFee = 2000,
  tax = 0,
  discount = 0,
}: OrderSummaryProps) {
  const total = subtotal + deliveryFee + tax - discount;

  return (
    <div className="bg-[#1C1C1C] rounded-lg p-6 space-y-4">
      <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-4">
        Order Summary
      </h3>

      {/* Items */}
      <div className="space-y-3 border-b border-[#2B2D5E]/20 pb-4">
        {items.map((item) => (
          <div key={`${item.product_id}-${item.size}`} className="flex justify-between">
            <div className="flex-1">
              <p className="text-[#F7F4EF] text-sm font-light">
                {item.product.name}
              </p>
              <p className="text-[#C9BFA8] text-xs font-light">
                {item.size} • {item.colorway} • x{item.quantity}
              </p>
            </div>
            <p className="text-[#F7F4EF] font-semibold text-sm">
              {formatPrice(item.line_total)}
            </p>
          </div>
        ))}
      </div>

      {/* Breakdown */}
      <div className="space-y-2">
        <div className="flex justify-between text-[#C9BFA8] text-sm font-light">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        {deliveryFee > 0 && (
          <div className="flex justify-between text-[#C9BFA8] text-sm font-light">
            <span>Delivery</span>
            <span>{formatPrice(deliveryFee)}</span>
          </div>
        )}

        {tax > 0 && (
          <div className="flex justify-between text-[#C9BFA8] text-sm font-light">
            <span>Tax</span>
            <span>{formatPrice(tax)}</span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex justify-between text-[#F7E8C0] text-sm font-light">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
      </div>

      {/* Total */}
      <div className="border-t border-[#2B2D5E]/20 pt-4">
        <div className="flex justify-between items-center">
          <span className="text-[#F7F4EF] font-semibold tracking-widest">
            Total
          </span>
          <span className="text-[#F7F4EF] font-bold text-lg">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default OrderSummary;
