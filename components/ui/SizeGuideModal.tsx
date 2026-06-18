// RAW KIGALI - Size Guide Modal Component
// Modal for displaying size guide and selection

import { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  sizes: string[];
  onSelectSize?: (size: string) => void;
}

export function SizeGuideModal({
  isOpen,
  onClose,
  sizes,
  onSelectSize,
}: SizeGuideModalProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const handleSelectSize = (size: string) => {
    setSelectedSize(size);
    onSelectSize?.(size);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#1C1C1C] rounded-lg p-6 max-w-md w-full mx-4 z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[#F7F4EF] font-semibold tracking-widest">
                Size Guide
              </h2>
              <button
                onClick={onClose}
                className="text-[#C9BFA8] hover:text-[#F7F4EF] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Size Chart */}
            <div className="mb-6 overflow-x-auto">
              <table className="w-full text-sm font-light">
                <thead>
                  <tr className="border-b border-[#2B2D5E]/20">
                    <th className="text-[#F7F4EF] text-left py-2">Size</th>
                    <th className="text-[#F7F4EF] text-left py-2">Chest (cm)</th>
                    <th className="text-[#F7F4EF] text-left py-2">Length (cm)</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { size: 'XS', chest: '84', length: '66' },
                    { size: 'S', chest: '89', length: '68' },
                    { size: 'M', chest: '97', length: '71' },
                    { size: 'L', chest: '107', length: '74' },
                    { size: 'XL', chest: '117', length: '76' },
                    { size: 'XXL', chest: '127', length: '78' },
                  ].map((row) => (
                    <tr
                      key={row.size}
                      className="border-b border-[#2B2D5E]/10 hover:bg-[#0F0E0D] transition-colors"
                    >
                      <td className="text-[#F7F4EF] py-2">{row.size}</td>
                      <td className="text-[#C9BFA8] py-2">{row.chest}</td>
                      <td className="text-[#C9BFA8] py-2">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Size Selection */}
            <div className="mb-6">
              <h3 className="text-[#F7F4EF] font-light text-sm mb-3 tracking-widest">
                Select Your Size
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => handleSelectSize(size)}
                    className={`py-2 rounded font-semibold tracking-widest transition-all ${
                      selectedSize === size
                        ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                        : 'bg-[#0F0E0D] text-[#C9BFA8] hover:text-[#F7F4EF] border border-[#2B2D5E]/30'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2 bg-[#0F0E0D] text-[#F7F4EF] rounded font-semibold tracking-widest hover:bg-[#1C1C1C] transition-colors border border-[#2B2D5E]/30"
              >
                Close
              </button>
              <button
                onClick={onClose}
                disabled={!selectedSize}
                className="flex-1 px-4 py-2 bg-[#2B2D5E] text-[#F7F4EF] rounded font-semibold tracking-widest hover:bg-[#3B5070] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default SizeGuideModal;
