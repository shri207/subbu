import React from 'react';
import { X, Trash2, Plus, Minus, MessageSquare, Phone, Coffee, CheckCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { BRAND_INFO } from '../data/cafeData';

export interface WishlistItem {
  item: MenuItem;
  quantity: number;
}

interface ChaiCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: WishlistItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
}

export const ChaiCalculatorModal: React.FC<ChaiCalculatorModalProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearAll,
}) => {
  if (!isOpen) return null;

  const grandTotal = items.reduce((sum, i) => sum + i.item.price * i.quantity, 0);

  const generateWhatsAppMessage = () => {
    let text = `*Hi Subba Rao Cafe!* I am planning my order:\n\n`;
    items.forEach((i) => {
      text += `• ${i.item.name} (${i.item.teluguName || ''}) x${i.quantity} = ₹${i.item.price * i.quantity}\n`;
    });
    text += `\n*Total Estimate:* ₹${grandTotal}\n`;
    text += `\nLocation: Alwal, Hyderabad. I will visit shortly!`;
    return encodeURIComponent(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#FFF8EF] w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-5 bg-[#6F4E37] text-white flex items-center justify-between border-b border-[#C9A227]/30">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#C9A227] text-black flex items-center justify-center font-bold">
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-heading font-bold text-lg leading-tight text-[#FFF8EF]">Order Estimator</h3>
              <p className="text-xs text-[#F4E8D5]/80">Plan your tea & snack bill before visiting</p>
            </div>
          </div>

          <button
            onClick={onClose}
            id="close-calculator-drawer"
            className="p-1.5 rounded-full hover:bg-white/10 text-white/80 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-20 px-4">
              <div className="w-16 h-16 rounded-full bg-[#F4E8D5] text-[#6F4E37] flex items-center justify-center mx-auto mb-4">
                <Coffee className="w-8 h-8 text-[#C9A227]" />
              </div>
              <h4 className="font-bold text-[#4B2E2B] text-lg mb-1">Your Estimate list is empty</h4>
              <p className="text-xs text-[#222222]/70 max-w-xs mx-auto mb-6">
                Browse our menu and click "Add to Estimate" to calculate your tea break total.
              </p>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full bg-[#6F4E37] text-white font-bold text-xs"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between pb-2 border-b border-[#F4E8D5]">
                <span className="text-xs font-bold text-[#6F4E37] uppercase tracking-wider">
                  Selected Items ({items.length})
                </span>
                <button
                  onClick={onClearAll}
                  className="text-xs text-red-700 hover:underline flex items-center gap-1 font-semibold"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear All
                </button>
              </div>

              <div className="space-y-3">
                {items.map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="p-3 rounded-2xl bg-white border border-[#F4E8D5] shadow-sm flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover"
                      referrerPolicy="no-referrer"
                    />

                    <div className="flex-1 min-w-0">
                      <h5 className="font-bold text-[#4B2E2B] text-sm truncate">{item.name}</h5>
                      <p className="text-xs text-[#6F4E37] font-semibold">₹{item.price} each</p>
                    </div>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center rounded-full bg-[#FFF8EF] border border-[#C4A482]/40">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 text-[#6F4E37] hover:bg-[#F4E8D5] rounded-full"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-2 font-bold text-xs text-[#4B2E2B]">{quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 text-[#6F4E37] hover:bg-[#F4E8D5] rounded-full"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="p-1 text-gray-400 hover:text-red-600"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Footer with Totals & WhatsApp/Call CTA */}
        {items.length > 0 && (
          <div className="p-5 bg-white border-t border-[#F4E8D5] space-y-3">
            <div className="flex items-center justify-between font-bold text-base text-[#4B2E2B]">
              <span>Estimated Total:</span>
              <span className="text-xl text-[#6F4E37] font-serif-heading">₹{grandTotal}</span>
            </div>

            <p className="text-[11px] text-gray-500 text-center">
              *Pay directly at the café counter during your visit.
            </p>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`https://wa.me/${BRAND_INFO.phoneClean}?text=${generateWhatsAppMessage()}`}
                target="_blank"
                rel="noreferrer"
                id="whatsapp-order-btn"
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 shadow-md transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp Order</span>
              </a>

              <a
                href={`tel:${BRAND_INFO.phoneClean}`}
                id="call-cafe-estimator-btn"
                className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#6F4E37] text-white font-bold text-xs hover:bg-[#4B2E2B] shadow-md transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C9A227]" />
                <span>Call Cafe</span>
              </a>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
