'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useTransform,
  PanInfo,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export interface ReceiptItem {
  name: string;
  qty: number;
  price: number;
}

export interface ReceiptOrder {
  store: string;
  address: string;
  items: ReceiptItem[];
  taxRate: number;
}

const LIVE_TEMPLATES: ReceiptOrder[] = [
  {
    store: 'NORTHSIDE COFFEE',
    address: '214 Mercer St, New York',
    items: [
      { name: '2 x Flat white', qty: 1, price: 9.0 },
      { name: 'Almond croissant', qty: 1, price: 4.5 },
      { name: 'Cold brew', qty: 1, price: 5.25 },
      { name: 'Banana bread', qty: 1, price: 3.75 },
    ],
    taxRate: 0.08875,
  },
  {
    store: 'RETAILHUB STUDIO',
    address: '88 Spring St, SoHo NY',
    items: [
      { name: 'Merino crewneck', qty: 1, price: 68.0 },
      { name: '2 x Canvas tote', qty: 1, price: 37.0 },
      { name: 'Gift wrap', qty: 1, price: 4.0 },
    ],
    taxRate: 0.08875,
  },
  {
    store: 'FRESHMART MARKET',
    address: '410 Bedford Ave, Brooklyn',
    items: [
      { name: 'Espresso beans 1lb', qty: 1, price: 16.5 },
      { name: '2 x Sourdough loaf', qty: 1, price: 12.5 },
      { name: '3 x Cold juice', qty: 1, price: 16.5 },
    ],
    taxRate: 0.05,
  },
];

function TopSerratedEdge() {
  return (
    <svg
      viewBox="0 0 280 10"
      preserveAspectRatio="none"
      className="block h-2.5 w-full"
      aria-hidden
    >
      <polygon
        fill="#f7f5f0"
        points="0,10 0,0 7,8 14,0 21,8 28,0 35,8 42,0 49,8 56,0 63,8 70,0 77,8 84,0 91,8 98,0 105,8 112,0 119,8 126,0 133,8 140,0 147,8 154,0 161,8 168,0 175,8 182,0 189,8 196,0 203,8 210,0 217,8 224,0 231,8 238,0 245,8 252,0 259,8 266,0 273,8 280,0 280,10"
      />
    </svg>
  );
}

interface ReceiptPrinterProps {
  className?: string;
}

const TOTAL_PRINT_STEPS = 7;

/**
 * Clean, distraction-free upright thermal Receipt Printer:
 * - Printer base sits at the bottom with a single glowing green LED
 * - Receipt feeds UPWARD out of the slot line-by-line
 * - Continuously bills new live orders (drag upward to tear off)
 */
export function ReceiptPrinter({ className }: ReceiptPrinterProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.25 });

  const [billNumber, setBillNumber] = useState(4832);
  const [templateIdx, setTemplateIdx] = useState(0);
  const [status, setStatus] = useState<'idle' | 'printing' | 'ready' | 'tearing'>('idle');
  const [printStep, setPrintStep] = useState(0);
  const [printKey, setPrintKey] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [timeStr, setTimeStr] = useState('09:14');

  const hasStartedOnceRef = useRef(false);
  const stepTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoNextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dragY = useMotionValue(0);
  const tearOpacity = useTransform(dragY, [0, -80, -140], [1, 0.95, 0.6]);
  const tearRotate = useTransform(dragY, [0, -120], [0, 3]);

  const clearTimers = useCallback(() => {
    if (stepTimerRef.current) {
      clearInterval(stepTimerRef.current);
      stepTimerRef.current = null;
    }
    if (autoNextTimerRef.current) {
      clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
  }, []);

  const startNextBill = useCallback(
    (advanceOrder = true) => {
      clearTimers();

      if (advanceOrder) {
        setBillNumber((n) => n + 1);
        setTemplateIdx((i) => (i + 1) % LIVE_TEMPLATES.length);
      }

      const now = new Date();
      setTimeStr(
        `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      );

      setPrintKey((k) => k + 1);
      setPrintStep(1);
      setStatus('printing');
      dragY.set(0);

      let step = 1;
      stepTimerRef.current = setInterval(() => {
        step += 1;
        setPrintStep(step);

        if (step >= TOTAL_PRINT_STEPS) {
          if (stepTimerRef.current) clearInterval(stepTimerRef.current);
          stepTimerRef.current = null;
          setStatus('ready');
        }
      }, 210);
    },
    [clearTimers, dragY]
  );

  // Start printing only when visible in viewport; stop timers when scrolled away
  useEffect(() => {
    if (inView) {
      const shouldAdvance = hasStartedOnceRef.current;
      hasStartedOnceRef.current = true;
      startNextBill(shouldAdvance);
    } else {
      clearTimers();
      setStatus('idle');
    }
    return () => clearTimers();
  }, [inView, startNextBill, clearTimers]);

  useEffect(() => {
    if (!inView || status !== 'ready' || isHovered) return;

    autoNextTimerRef.current = setTimeout(() => {
      setStatus('tearing');
      setTimeout(() => {
        if (inView) startNextBill(true);
      }, 420);
    }, 2400);

    return () => {
      if (autoNextTimerRef.current) {
        clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = null;
      }
    };
  }, [inView, status, isHovered, startNextBill]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y < -55 || info.velocity.y < -300) {
      clearTimers();
      setStatus('tearing');
      dragY.set(0);
      setTimeout(() => {
        startNextBill(true);
      }, 380);
    }
  };

  const order = LIVE_TEMPLATES[templateIdx];
  const subtotal = order.items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tax = subtotal * order.taxRate;
  const total = subtotal + tax;

  const stepProgress = status === 'ready' ? 1 : printStep / TOTAL_PRINT_STEPS;
  const feedOffsetY = 215 * (1 - stepProgress);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        'relative flex flex-col items-center justify-center py-6',
        className
      )}
    >
      <div className="relative flex w-full max-w-[340px] flex-col items-center">
        {/* Paper Clipping Stage */}
        <div className="relative z-10 -mb-2.5 flex h-[325px] w-full items-end justify-center overflow-hidden px-4">
          <AnimatePresence mode="wait">
            {status !== 'tearing' && status !== 'idle' && (
              <motion.div
                key={printKey}
                drag={status === 'ready' ? 'y' : false}
                dragConstraints={{ top: -150, bottom: 0 }}
                dragElastic={{ top: 0.35, bottom: 0.04 }}
                dragSnapToOrigin
                onDragEnd={handleDragEnd}
                style={{ y: dragY, opacity: tearOpacity, rotate: tearRotate }}
                initial={{ y: 240, opacity: 0.9 }}
                animate={{ y: feedOffsetY, opacity: 1 }}
                exit={{
                  y: -260,
                  opacity: 0,
                  rotate: 4,
                  scale: 0.96,
                  transition: { duration: 0.36, ease: [0.32, 0, 0.67, 0] },
                }}
                transition={{
                  type: 'spring',
                  stiffness: 230,
                  damping: 24,
                  mass: 0.65,
                }}
                whileHover={status === 'ready' ? { y: -4 } : undefined}
                whileDrag={{ scale: 1.015, cursor: 'grabbing' }}
                className={cn(
                  'w-[264px] select-none drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)]',
                  status === 'ready' ? 'cursor-grab' : 'cursor-wait'
                )}
              >
                <TopSerratedEdge />

                <div className="bg-[#f7f5f0] px-5 pt-3.5 pb-6 font-mono text-[11.5px] text-[#222026]">
                  <div className="text-center">
                    <p className="text-[13px] font-bold tracking-[0.14em] text-[#18161c]">
                      {order.store}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-neutral-500">{order.address}</p>
                  </div>

                  <div className="mt-3.5 flex justify-between text-[10.5px] text-neutral-500">
                    <span>ORDER #{billNumber}</span>
                    <span>{timeStr}</span>
                  </div>
                  <p className="text-[10.5px] text-neutral-500">02 DEC 2026</p>

                  <div className="my-2.5 border-t border-dashed border-neutral-400/75" />

                  <div className="space-y-1.5">
                    {order.items.map((item, idx) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0.15 }}
                        animate={{ opacity: printStep >= 2 + idx ? 1 : 0.15 }}
                        transition={{ duration: 0.16 }}
                        className="flex justify-between gap-2 text-[#1e1c24]"
                      >
                        <span className="truncate">{item.name}</span>
                        <span className="shrink-0 font-medium">${item.price.toFixed(2)}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="my-2.5 border-t border-dashed border-neutral-400/75" />

                  <motion.div
                    initial={{ opacity: 0.15 }}
                    animate={{ opacity: printStep >= 6 ? 1 : 0.15 }}
                    transition={{ duration: 0.18 }}
                    className="space-y-1"
                  >
                    <div className="flex justify-between text-neutral-500">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-500">
                      <span>Tax {(order.taxRate * 100).toFixed(3).replace(/\.?0+$/, '')}%</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between pt-1 text-[13px] font-extrabold text-[#111015]">
                      <span>TOTAL</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Sleek Dark Matte Printer Base at the Bottom */}
        <motion.div
          animate={
            status === 'printing'
              ? { x: [0, -0.6, 0.6, -0.4, 0.4, 0] }
              : { x: 0 }
          }
          transition={
            status === 'printing'
              ? { duration: 0.15, repeat: Infinity, ease: 'linear' }
              : { duration: 0.2 }
          }
          className="relative z-20 w-[308px] rounded-2xl border border-white/10 bg-gradient-to-b from-[#232229] via-[#17161c] to-[#0f0e13] px-4 pt-2.5 pb-4 shadow-[0_18px_36px_rgba(0,0,0,0.75)]"
        >
          <div className="mx-auto h-2 w-[92%] rounded-full bg-[#060508] shadow-inner" />

          <div className="mt-2.5 flex justify-end px-1">
            <span
              className={cn(
                'h-2 w-2 rounded-full transition-all',
                status === 'printing'
                  ? 'animate-ping bg-emerald-400 shadow-[0_0_8px_#34d399]'
                  : 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
              )}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
