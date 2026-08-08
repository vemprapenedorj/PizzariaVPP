import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight, Flame, MapPin, CheckCircle, Phone } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartId: string, newQty: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'retirada'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [address, setAddress] = useState('');
  const [neighborhood, setNeighborhood] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'cartao' | 'dinheiro'>('pix');
  const [changeFor, setChangeFor] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const deliveryFee = orderType === 'delivery' ? 7.90 : 0;
  const totalPrice = subtotal + deliveryFee;

  const handleSendWhatsAppOrder = () => {
    if (cartItems.length === 0) return;

    let text = `*NOVO PEDIDO - LA DIVINA PIZZA*\n\n`;
    text += `👤 *Cliente:* ${customerName || 'Não informado'}\n`;
    text += `🛵 *Tipo:* ${orderType === 'delivery' ? 'Entrega em Domicílio' : 'Retirada no Salão'}\n`;

    if (orderType === 'delivery') {
      text += `📍 *Endereço:* ${address || 'Endereço a confirmar'}\n`;
      if (neighborhood) text += `🏙️ *Bairro:* ${neighborhood}\n`;
    }

    text += `\n📋 *ITENS DO PEDIDO:*\n`;

    cartItems.forEach((cItem, index) => {
      text += `\n*${index + 1}. ${cItem.item.name}*`;
      if (cItem.secondaryItem) {
        text += ` (1/2 ${cItem.item.name} + 1/2 ${cItem.secondaryItem.name})`;
      }
      text += `\n   Tamanho: ${cItem.size.toUpperCase()} | Qtd: ${cItem.quantity}x`;
      
      if (cItem.selectedEdge) {
        text += `\n   Borda: ${cItem.selectedEdge.name}`;
      }

      if (cItem.notes) {
        text += `\n   Obs: ${cItem.notes}`;
      }

      text += `\n   Valor: R$ ${(cItem.unitPrice * cItem.quantity).toFixed(2)}\n`;
    });

    text += `\n💳 *Forma de Pagamento:* ${
      paymentMethod === 'pix'
        ? 'PIX (Chave enviada no WhatsApp)'
        : paymentMethod === 'cartao'
        ? 'Cartão na Entrega (Maquininha)'
        : `Dinheiro ${changeFor ? `(Troco para R$ ${changeFor})` : '(Sem troco)'}`
    }\n`;

    text += `\n💵 *Subtotal:* R$ ${subtotal.toFixed(2)}`;
    if (orderType === 'delivery') {
      text += `\n🛵 *Taxa de Entrega:* R$ ${deliveryFee.toFixed(2)}`;
    }
    text += `\n💰 *VALOR TOTAL:* R$ ${totalPrice.toFixed(2)}\n`;
    text += `\nAguardando confirmação e tempo estimado de entrega!`;

    const encodedText = encodeURIComponent(text);
    window.open(`https://wa.me/5511999999999?text=${encodedText}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md bg-[#0d0d12] border-l border-zinc-800 text-zinc-100 shadow-2xl flex flex-col justify-between"
            >
              
              {/* Header */}
              <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-white">Seu Pedido</h3>
                    <span className="text-xs text-zinc-400">
                      {cartItems.length} {cartItems.length === 1 ? 'item selecionado' : 'itens selecionados'}
                    </span>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 rounded-full bg-zinc-800 text-zinc-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body Item List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 mx-auto">
                      <Flame className="w-8 h-8" />
                    </div>
                    <p className="text-zinc-400 text-sm">Seu carrinho está vazio.</p>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-full bg-amber-500 text-black font-bold text-xs uppercase"
                    >
                      Ver Oápio
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3">
                      {cartItems.map((cItem) => (
                        <div
                          key={cItem.cartId}
                          className="p-4 rounded-2xl bg-zinc-900/80 border border-zinc-800/80 flex gap-3 relative group"
                        >
                          <img
                            src={cItem.item.image}
                            alt={cItem.item.name}
                            className="w-16 h-16 rounded-xl object-cover shrink-0"
                            referrerPolicy="no-referrer"
                          />

                          <div className="flex-1 min-w-0 pr-6">
                            <h4 className="font-bold text-xs text-white truncate">{cItem.item.name}</h4>
                            {cItem.secondaryItem && (
                              <p className="text-[11px] text-amber-400 truncate">
                                + 1/2 {cItem.secondaryItem.name}
                              </p>
                            )}

                            <div className="flex flex-wrap gap-x-2 text-[11px] text-zinc-400 mt-0.5">
                              <span>Tam: <strong className="text-zinc-200">{cItem.size.toUpperCase()}</strong></span>
                              {cItem.selectedEdge && (
                                <span>Borda: <strong className="text-amber-300">{cItem.selectedEdge.name}</strong></span>
                              )}
                            </div>

                            {cItem.notes && (
                              <p className="text-[10px] text-zinc-500 italic mt-1 line-clamp-1">
                                {cItem.notes}
                              </p>
                            )}

                            <div className="flex items-center justify-between mt-2 pt-2 border-t border-zinc-800">
                              <span className="font-serif-luxury font-bold text-sm text-amber-400">
                                R$ {(cItem.unitPrice * cItem.quantity).toFixed(2)}
                              </span>

                              {/* Qty Counter */}
                              <div className="flex items-center gap-2 bg-zinc-800 rounded-lg p-1 border border-zinc-700">
                                <button
                                  onClick={() => onUpdateQuantity(cItem.cartId, cItem.quantity - 1)}
                                  className="w-5 h-5 flex items-center justify-center text-zinc-300 hover:text-white"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-bold text-white px-1">{cItem.quantity}</span>
                                <button
                                  onClick={() => onUpdateQuantity(cItem.cartId, cItem.quantity + 1)}
                                  className="w-5 h-5 flex items-center justify-center text-zinc-300 hover:text-white"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Delete Item Button */}
                          <button
                            onClick={() => onRemoveItem(cItem.cartId)}
                            className="absolute top-3 right-3 text-zinc-500 hover:text-red-400"
                            aria-label="Remover"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Delivery / Pickup Selector */}
                    <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3 text-xs pt-4">
                      <div className="flex items-center justify-between font-bold uppercase text-zinc-300">
                        <span>Modalidade de Entrega</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setOrderType('delivery')}
                          className={`p-2.5 rounded-xl border font-bold text-center transition-all ${
                            orderType === 'delivery'
                              ? 'bg-amber-500 text-black border-amber-400'
                              : 'bg-zinc-800/80 text-zinc-400 border-zinc-700'
                          }`}
                        >
                          🛵 Delivery (Entrega)
                        </button>

                        <button
                          onClick={() => setOrderType('retirada')}
                          className={`p-2.5 rounded-xl border font-bold text-center transition-all ${
                            orderType === 'retirada'
                              ? 'bg-amber-500 text-black border-amber-400'
                              : 'bg-zinc-800/80 text-zinc-400 border-zinc-700'
                          }`}
                        >
                          🏬 Retirar na Loja
                        </button>
                      </div>

                      {/* Customer Details Form */}
                      <div className="space-y-2 pt-2">
                        <input
                          type="text"
                          name="name"
                          autoComplete="name"
                          spellCheck={false}
                          placeholder="Seu Nome Completo"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-400"
                        />

                        {orderType === 'delivery' && (
                          <>
                            <input
                              type="text"
                              name="street-address"
                              autoComplete="street-address"
                              spellCheck={false}
                              placeholder="Rua, Número, Complemento"
                              value={address}
                              onChange={(e) => setAddress(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-400"
                            />
                            <input
                              type="text"
                              name="address-level2"
                              spellCheck={false}
                              placeholder="Bairro em Penedo"
                              value={neighborhood}
                              onChange={(e) => setNeighborhood(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-400"
                            />
                          </>
                        )}

                        {/* Payment Selector */}
                        <div className="pt-2">
                          <label className="text-[10px] uppercase font-bold text-zinc-400 block mb-1">
                            Forma de Pagamento
                          </label>
                          <div className="grid grid-cols-3 gap-1.5">
                            {[
                              { id: 'pix', label: 'PIX (Instant)' },
                              { id: 'cartao', label: 'Cartão' },
                              { id: 'dinheiro', label: 'Dinheiro' }
                            ].map((pm) => (
                              <button
                                key={pm.id}
                                type="button"
                                onClick={() => setPaymentMethod(pm.id as any)}
                                className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold transition-all ${
                                  paymentMethod === pm.id
                                    ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                                    : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                                }`}
                              >
                                {pm.label}
                              </button>
                            ))}
                          </div>

                          {paymentMethod === 'dinheiro' && (
                            <input
                              type="text"
                              name="cash-change"
                              placeholder="Troco para quanto? (Ex: R$ 100)"
                              value={changeFor}
                              onChange={(e) => setChangeFor(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-xs text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-amber-400 mt-2"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Footer Summary & Checkout */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-zinc-800 bg-[#08080a] space-y-4">
                  <div className="space-y-1.5 text-xs tabular-nums">
                    <div className="flex justify-between text-zinc-400">
                      <span>Subtotal</span>
                      <span>R$ {subtotal.toFixed(2)}</span>
                    </div>
                    {orderType === 'delivery' && (
                      <div className="flex justify-between text-zinc-400">
                        <span>Taxa de Entrega</span>
                        <span>R$ {deliveryFee.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between font-serif-luxury font-extrabold text-lg text-white pt-2 border-t border-zinc-800">
                      <span>Total</span>
                      <span className="gold-gradient-text">R$ {totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleSendWhatsAppOrder}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-black font-extrabold text-sm uppercase tracking-wider hover:brightness-110 shadow-lg gold-glow flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 fill-black" />
                    <span>Enviar Pedido pelo WhatsApp</span>
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
