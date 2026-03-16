import React from 'react';
import { motion } from 'framer-motion';
import { formatPrice } from '@/data/products';
import { Package2 } from 'lucide-react';

const OrderSummary = ({ items = [], subtotal }) => {
  const deliveryCost = {
    baghdad: 5000,
    other: 10000
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-effect rounded-lg p-6"
    >
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <Package2 className="h-5 w-5" />
        ملخص الطلب
      </h3>

      <div className="space-y-4 mb-6">
        {items.map((item, index) => {
          const finalPrice = item.discounted_price && item.discounted_price < item.price
            ? item.discounted_price
            : item.price;
          const hasDiscount = item.discounted_price && item.discounted_price < item.price;

          return (
            <motion.div
              key={item.id || index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 rounded-lg p-4 border border-white/10"
            >
              {/* معلومات المنتج الأساسية */}
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-primary font-medium text-sm bg-primary/20 px-2 py-1 rounded">
                      {item.quantity} x
                    </span>
                    <h4 className="text-white font-medium">{item.name}</h4>
                  </div>
                </div>

                {/* السعر */}
                <div className="text-left">
                  {hasDiscount ? (
                    <div className="space-y-1">
                      <div className="text-red-400 line-through text-sm">
                        {formatPrice(item.price * item.quantity)}
                      </div>
                      <div className="text-green-400 font-bold">
                        {formatPrice(finalPrice * item.quantity)}
                      </div>
                    </div>
                  ) : (
                    <div className="text-white font-bold">
                      {formatPrice(finalPrice * item.quantity)}
                    </div>
                  )}
                </div>
              </div>

              {/* تفاصيل السعر */}
              <div className="border-t border-white/10 pt-2 text-xs text-white/60">
                <div className="flex justify-between">
                  <span>سعر القطعة:</span>
                  <span className="flex items-center gap-2">
                    {hasDiscount && (
                      <span className="line-through text-red-400">
                        {formatPrice(item.price)}
                      </span>
                    )}
                    <span className={hasDiscount ? "text-green-400 font-medium" : "text-white/80"}>
                      {formatPrice(finalPrice)}
                    </span>
                  </span>
                </div>
                {hasDiscount && (
                  <div className="flex justify-between mt-1">
                    <span>مقدار الخصم:</span>
                    <span className="text-green-400 font-medium">
                      -{formatPrice((item.price - finalPrice) * item.quantity)}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="border-t border-white/10 pt-4 mb-4">
        <div className="flex justify-between mb-2">
          <span className="text-white/60">المجموع الفرعي:</span>
          <span className="text-white">{formatPrice(subtotal)}</span>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4 mb-4">
        <div className="text-center mb-4 p-4 bg-yellow-400/20 border border-yellow-500 rounded-lg">
          <h4 className="text-xl font-bold text-yellow-300 mb-2">تكلفة التوصيل:</h4>
          <div className="space-y-2 font-bold">
            <p className="text-yellow-200">بغداد: {formatPrice(deliveryCost.baghdad)}</p>
            <p className="text-yellow-200">المحافظات الأخرى: {formatPrice(deliveryCost.other)}</p>
          </div>
          <h2 className="text-yellow-200/80 mt-3">ملاحظة: أسعار التوصيل قابلة للتغيير حسب حجم الطلب وكميته.</h2>
        </div>
      </div>
    </motion.div>
  );
};

export default OrderSummary;
