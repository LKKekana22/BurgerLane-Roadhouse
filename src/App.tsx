import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu, X, Plus, Minus, Trash2, MapPin, Phone, Clock, Facebook, Instagram, Music2, Check, Star, Zap } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- UTILS ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- TYPES ---
interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  category: string;
  popular?: boolean;
  special?: boolean;
  emoji?: string;
}

interface CartItem extends MenuItem {
  quantity: number;
}

interface OrderDetails {
  type: 'COLLECTION' | 'DELIVERY';
  name: string;
  phone: string;
  address: string;
  notes: string;
}

// --- DATA ---
const MENU_DATA: MenuItem[] = [
  // BURGERS
  { id: 'b1', name: 'Beef Burger with Chips & 440ml Coke', price: 84, description: 'Classic beef patty with our secret sauce.', category: 'BURGERS', popular: true, emoji: '🍔' },
  { id: 'b2', name: 'Double Decker (2 Patties) with Chips & 440ml Coke', price: 112, description: 'Double the beef, double the satisfaction.', category: 'BURGERS', emoji: '🍔' },
  { id: 'b3', name: 'Dagwood Burger with Chips & 440ml Coke', price: 114, description: 'The legend: Egg, Bacon, Cheese & Beef.', category: 'BURGERS', popular: true, emoji: '🍳' },
  { id: 'b4', name: 'Monster Burger', price: 145, description: 'Our biggest burger yet. Not for the faint-hearted.', category: 'BURGERS', popular: true, emoji: '👹' },
  { id: 'b5', name: 'Cheese Burger', price: 95, category: 'BURGERS', emoji: '🧀' },
  { id: 'b6', name: 'Bacon Burger', price: 99, category: 'BURGERS', emoji: '🥓' },
  { id: 'b7', name: 'Mushroom Burger', price: 99, category: 'BURGERS', emoji: '🍄' },
  { id: 'b8', name: 'Chicken Burger', price: 89, category: 'BURGERS', emoji: '🍗' },

  // FAMILY COMBOS
  { id: 'c1', name: 'Dagwood Combo', price: 425, description: '4 Dagwoods, Large Chips & 2L Coke', category: 'FAMILY COMBOS', popular: true, emoji: '👨‍👩‍👧‍👦' },
  { id: 'c2', name: 'Cheese Burger Combo', price: 315, description: '4 Cheese Burgers, Large Chips & 2L Coke', category: 'FAMILY COMBOS', emoji: '🍔' },
  { id: 'c3', name: 'Hamburger Combo', price: 299, description: '4 Hamburgers, Large Chips & 2L Coke', category: 'FAMILY COMBOS', emoji: '🍔' },
  { id: 'c4', name: 'Monster Combo', price: 438, description: '3 Monster Burgers, Large Chips & 2L Coke', category: 'FAMILY COMBOS', emoji: '👹' },
  { id: 'c5', name: 'Family Pack Combo', price: 420, description: 'Full Chicken, Large Chips & 2L Coke', category: 'FAMILY COMBOS', emoji: '🍗' },
  { id: 'c6', name: 'Chicken Burger Combo', price: 399, description: '6x Chicken Burgers, Large Chips & 2L Coke', category: 'FAMILY COMBOS', emoji: '🍗' },

  // GRILLS
  { id: 'g1', name: 'Pork Chop Grill', price: 129, description: '1x Egg, Chips, Salad & Toast', category: 'GRILLS', emoji: '🥩' },
  { id: 'g2', name: 'Eisbein with Chips', price: 144, category: 'GRILLS', emoji: '🍖' },
  { id: 'g3', name: 'Shoulder Ribs', price: 95, category: 'GRILLS', emoji: '🍖' },
  { id: 'g4', name: 'Short Ribs', price: 110, category: 'GRILLS', emoji: '🍖' },
  { id: 'g5', name: 'Baby Ribs', price: 125, category: 'GRILLS', emoji: '🍖' },
  { id: 'g6', name: 'Full Rack Ribs', price: 189, category: 'GRILLS', emoji: '🍖' },

  // CHICKEN
  { id: 'ch1', name: '6x Chicken Wings with Chips', price: 96, category: 'CHICKEN', emoji: '🍗' },
  { id: 'ch2', name: '12x Chicken Wings with Chips', price: 185, category: 'CHICKEN', emoji: '🍗' },
  { id: 'ch3', name: '4x Riblets + 2x Wings with Chips', price: 114, category: 'CHICKEN', emoji: '🍗' },
  { id: 'ch4', name: '8x Riblets + 5x Wings with Chips', price: 225, category: 'CHICKEN', emoji: '🍗' },
  { id: 'ch5', name: 'Chicken Wrap Single', price: 64, category: 'CHICKEN', emoji: '🌯' },
  { id: 'ch6', name: 'Chicken Wrap Double', price: 112, category: 'CHICKEN', emoji: '🌯' },

  // PIZZA
  { id: 'p1', name: 'Regina', price: 103, description: 'Ham & Mushroom', category: 'PIZZA', emoji: '🍕' },
  { id: 'p2', name: 'Margarita', price: 98, description: 'Classic Cheese & Tomato', category: 'PIZZA', emoji: '🍕' },
  { id: 'p3', name: 'Hawaiian', price: 103, description: 'Ham & Pineapple', category: 'PIZZA', emoji: '🍕' },
  { id: 'p4', name: 'Russian', price: 105, category: 'PIZZA', emoji: '🍕' },
  { id: 'p5', name: 'Veggie', price: 100, category: 'PIZZA', emoji: '🍕' },
  { id: 'p6', name: 'Bacon Deluxe', price: 145, description: 'Bacon, Feta, Avocado', category: 'PIZZA', emoji: '🍕' },
  { id: 'p7', name: 'Chicken Deluxe', price: 150, description: 'Chicken, Mushroom, Onion, BBQ', category: 'PIZZA', emoji: '🍕' },
  { id: 'p8', name: 'Margherita Deluxe', price: 140, category: 'PIZZA', emoji: '🍕' },
  { id: 'p9', name: 'Buy Any 2 Large Pizzas + FREE 2L Coke', price: 208, category: 'PIZZA', special: true, emoji: '🔥' },
  { id: 'p10', name: 'Buy Any 2 Monster Pizzas + FREE 2L Coke', price: 219, category: 'PIZZA', special: true, emoji: '🔥' },
  { id: 'p11', name: 'Double Large Pizza Mania (Any 2)', price: 172, category: 'PIZZA', special: true, emoji: '🔥' },

  // KIDDIES MEALS
  { id: 'k1', name: 'Toasted Cheese & Chips', price: 60, description: 'Includes Juice + Toy or Lucky Packet', category: 'KIDDIES MEALS', emoji: '🎁' },
  { id: 'k2', name: 'Chicken Burger & Chips', price: 60, description: 'Includes Juice + Toy or Lucky Packet', category: 'KIDDIES MEALS', emoji: '🎁' },
  { id: 'k3', name: 'Burger & Chips', price: 60, description: 'Includes Juice + Toy or Lucky Packet', category: 'KIDDIES MEALS', emoji: '🎁' },
  { id: 'k4', name: 'Hotdog & Chips', price: 60, description: 'Includes Juice + Toy or Lucky Packet', category: 'KIDDIES MEALS', emoji: '🎁' },
  { id: 'k5', name: 'Nuggets & Chips', price: 60, description: 'Includes Juice + Toy or Lucky Packet', category: 'KIDDIES MEALS', emoji: '🎁' },

  // FISH & SEA
  { id: 'f1', name: '4x PC Fish + Medium Chips', price: 320, category: 'FISH & SEA', emoji: '🐟' },
  { id: 'f2', name: '4x PC Fish + Large Chips', price: 380, category: 'FISH & SEA', emoji: '🐟' },
  { id: 'f3', name: '4x Russians + Medium Chips', price: 225, category: 'FISH & SEA', emoji: '🌭' },
  { id: 'f4', name: '4x Russians + Large Chips', price: 285, category: 'FISH & SEA', emoji: '🌭' },
  { id: 'f5', name: '6x Viennas + Medium Chips', price: 180, category: 'FISH & SEA', emoji: '🌭' },
  { id: 'f6', name: '6x Viennas + Large Chips', price: 248, category: 'FISH & SEA', emoji: '🌭' },

  // BREAKFAST
  { id: 'br1', name: 'Farmers Breakfast', price: 82, category: 'BREAKFAST', emoji: '🍳' },
  { id: 'br2', name: 'Sambos Breakfast', price: 104, category: 'BREAKFAST', emoji: '🍳' },

  // TOASTED SANDWICHES
  { id: 't1', name: 'Toasted Cheese', price: 35, category: 'TOASTED SANDWICHES', emoji: '🥪' },
  { id: 't2', name: 'Toasted Cheese & Tomato', price: 40, category: 'TOASTED SANDWICHES', emoji: '🥪' },
  { id: 't3', name: 'Toasted Cheese & Onion', price: 40, category: 'TOASTED SANDWICHES', emoji: '🥪' },
  { id: 't4', name: 'Toasted Ham & Cheese', price: 45, category: 'TOASTED SANDWICHES', emoji: '🥪' },
  { id: 't5', name: 'Toasted Tuna', price: 55, category: 'TOASTED SANDWICHES', emoji: '🥪' },
  { id: 't6', name: 'Toasted Mixed', price: 55, category: 'TOASTED SANDWICHES', emoji: '🥪' },

  // SCHWARMAS
  { id: 's1', name: 'Chicken Schwarma', price: 75, category: 'SCHWARMAS', emoji: '🌯' },
  { id: 's2', name: 'Beef Schwarma', price: 80, category: 'SCHWARMAS', emoji: '🌯' },
  { id: 's3', name: 'Bar & Mushroom Schwarma', price: 82, category: 'SCHWARMAS', emoji: '🌯' },

  // HOT DISHES
  { id: 'h1', name: 'Curry & Rice', price: 103, category: 'HOT DISHES', emoji: '🍛' },
  { id: 'h2', name: 'Curry & Mash', price: 103, category: 'HOT DISHES', emoji: '🍛' },
  { id: 'h3', name: 'Spaghetti Bolognaise', price: 139, category: 'HOT DISHES', emoji: '🍝' },

  // SALADS
  { id: 'sl1', name: 'Tuna Salad', price: 112, category: 'SALADS', emoji: '🥗' },
  { id: 'sl2', name: 'Greek Salad', price: 94, category: 'SALADS', emoji: '🥗' },
  { id: 'sl3', name: 'Cold Lunch', price: 64, category: 'SALADS', emoji: '🥗' },

  // OMELETTES
  { id: 'o1', name: 'Plain Omelette', price: 45, category: 'OMELETTES', emoji: '🍳' },
  { id: 'o2', name: 'Cheese Omelette', price: 55, category: 'OMELETTES', emoji: '🍳' },
  { id: 'o3', name: 'Mushroom Omelette', price: 60, category: 'OMELETTES', emoji: '🍳' },
  { id: 'o4', name: 'Mixed Omelette', price: 65, category: 'OMELETTES', emoji: '🍳' },

  // WAFFLES
  { id: 'w1', name: 'Belgian Waffle + Cream/Ice Cream', price: 56, category: 'WAFFLES', emoji: '🧇' },

  // SMOOTHIES
  { id: 'sm1', name: 'Fudge Caramel Smoothie (L)', price: 72, category: 'SMOOTHIES', emoji: '🥤' },
  { id: 'sm2', name: 'Coffee Freckle Smoothie (L)', price: 72, category: 'SMOOTHIES', emoji: '🥤' },
  { id: 'sm3', name: 'Ice Cappuccino Smoothie (L)', price: 72, category: 'SMOOTHIES', emoji: '🥤' },
  { id: 'sm4', name: 'Mango Smoothie (L)', price: 72, category: 'SMOOTHIES', emoji: '🥤' },
  { id: 'sm5', name: 'Passion Fruit Smoothie (L)', price: 72, category: 'SMOOTHIES', emoji: '🥤' },

  // DESSERTS
  { id: 'd1', name: 'Ice Cream Cone', price: 42, category: 'DESSERTS', emoji: '🍦' },
  { id: 'd2', name: 'Sundae', price: 55, category: 'DESSERTS', emoji: '🍦' },
  { id: 'd3', name: 'Large Sundae', price: 65, category: 'DESSERTS', emoji: '🍦' },
  { id: 'd4', name: 'Waffle Sundae', price: 82, category: 'DESSERTS', emoji: '🍦' },

  // DRINKS
  { id: 'dr1', name: 'Coke 330ml can', price: 18, category: 'DRINKS', emoji: '🥤' },
  { id: 'dr2', name: 'Fanta 330ml can', price: 18, category: 'DRINKS', emoji: '🥤' },
  { id: 'dr3', name: 'Sprite 330ml can', price: 18, category: 'DRINKS', emoji: '🥤' },
  { id: 'dr4', name: 'Coke 2L', price: 35, category: 'DRINKS', emoji: '🥤' },
  { id: 'dr5', name: 'Cappuccino', price: 28, category: 'DRINKS', emoji: '☕' },
  { id: 'dr6', name: 'Latte', price: 30, category: 'DRINKS', emoji: '☕' },
  { id: 'dr7', name: 'Espresso', price: 22, category: 'DRINKS', emoji: '☕' },
  { id: 'dr8', name: 'Slushie Large', price: 75, category: 'DRINKS', emoji: '🥤' },

  // SUNDAY LUNCH
  { id: 'sl1_sun', name: '1/4 Chicken Sunday Lunch', price: 77, description: 'Veggies, Rice & Roast Potatoes', category: 'SUNDAY LUNCH', special: true, emoji: '🍗' },
  { id: 'sl2_sun', name: 'Roast Beef Sunday Lunch', price: 83, description: 'Veggies, Rice & Roast Potatoes', category: 'SUNDAY LUNCH', special: true, emoji: '🥩' },
  { id: 'sl3_sun', name: 'Combo Sunday Lunch', price: 74, description: 'Upgrade R29 extra', category: 'SUNDAY LUNCH', special: true, emoji: '🍱' },
];

const CATEGORIES = Array.from(new Set(MENU_DATA.map(item => item.category)));

const REVIEWS = [
  { name: 'Thabo M.', text: 'Best Dagwood in Kempton! Portions are huge and always fresh.', rating: 5 },
  { name: 'Jessica van der Merwe', text: 'Love the Sunday lunch specials. Great value for money.', rating: 5 },
  { name: 'Marco F.', text: 'Fast service and the monster burger is actually a monster!', rating: 5 },
];

// --- COMPONENTS ---

const Logo = ({ className }: { className?: string }) => (
  <div className={cn("flex flex-col items-start leading-none select-none", className)}>
    <div className="flex flex-col">
      <span className="text-4xl md:text-5xl font-heading text-[#E8001C] drop-shadow-[2px_2px_0px_#000] tracking-tighter">BURGER</span>
      <span className="text-4xl md:text-5xl font-heading text-[#E8001C] drop-shadow-[2px_2px_0px_#000] tracking-tighter mt-[-8px]">LANE</span>
    </div>
    <span className="font-script text-2xl md:text-3xl text-[#1B3FA0] drop-shadow-[1px_1px_0px_#fff] mt-[-5px] ml-2">Roadhouse</span>
  </div>
);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bl_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    type: 'COLLECTION',
    name: '',
    phone: '',
    address: '',
    notes: '',
  });

  useEffect(() => {
    localStorage.setItem('bl_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(i => {
      if (i.id === id) {
        const newQty = Math.max(0, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }).filter(i => i.quantity > 0));
  };

  const clearCart = () => {
    if (window.confirm('Clear your current order?')) {
      setCart([]);
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleWhatsAppSend = () => {
    if (!orderDetails.name || !orderDetails.phone || (orderDetails.type === 'DELIVERY' && !orderDetails.address)) {
      alert('Please fill in all required fields.');
      return;
    }

    const itemsList = cart.map(item => `${item.quantity}x ${item.name} — R${item.price * item.quantity}`).join('\n');
    const message = `🍔 *BURGER LANE ROADHOUSE ORDER* 🍔
━━━━━━━━━━━━━━━━━━━━
👤 *Name:* ${orderDetails.name}
📞 *Phone:* ${orderDetails.phone}
🚗 *Order Type:* ${orderDetails.type}
📍 *Address:* ${orderDetails.type === 'DELIVERY' ? orderDetails.address : 'Collection'}
━━━━━━━━━━━━━━━━━━━━
📋 *ORDER ITEMS:*
${itemsList}
━━━━━━━━━━━━━━━━━━━━
💰 *SUBTOTAL: R${subtotal}*
📝 *Special Instructions:* ${orderDetails.notes || 'None'}
━━━━━━━━━━━━━━━━━━━━
_Sent via BurgerLane.co.za_`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/27119722821?text=${encodedMessage}`, '_blank');
    
    setCart([]);
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    alert('✅ Your order has been sent! The Burger Lane team will confirm your order and provide your total including any delivery fee via WhatsApp shortly.');
  };

  return (
    <div className="min-h-screen bg-black text-white font-body selection:bg-[#E8001C] selection:text-white">
      {/* --- GOOGLE FONTS --- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Dancing+Script:wght@700&family=Roboto:wght@400;700&display=swap');
        .font-heading { font-family: 'Bebas Neue', cursive; }
        .font-body { font-family: 'Roboto', sans-serif; }
        .font-script { font-family: 'Dancing Script', cursive; }
        
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        .animate-marquee-fast {
          animation: marquee 10s linear infinite;
        }
      `}</style>

      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-[100] bg-black border-b-2 border-[#E8001C] px-4 md:px-8 py-2 flex justify-between items-center">
        <Logo />
        
        <div className="hidden lg:flex items-center gap-8 font-heading text-xl">
          <a href="#menu" className="hover:text-[#E8001C] transition-colors relative group">
            MENU
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8001C] transition-all group-hover:w-full" />
          </a>
          <a href="#combos" className="hover:text-[#E8001C] transition-colors relative group">
            COMBOS
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8001C] transition-all group-hover:w-full" />
          </a>
          <a href="#sunday" className="hover:text-[#E8001C] transition-colors relative group">
            SUNDAY LUNCH
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8001C] transition-all group-hover:w-full" />
          </a>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="flex items-center gap-2 hover:text-[#E8001C] transition-colors relative"
          >
            <ShoppingCart size={24} />
            CART
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-4 bg-[#E8001C] text-white text-xs font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            onClick={() => setIsCheckoutOpen(true)}
            className="bg-[#E8001C] text-white px-6 py-2 rounded-sm hover:scale-105 transition-transform active:scale-95"
          >
            ORDER VIA WHATSAPP
          </button>
        </div>

        <div className="lg:hidden flex items-center gap-4">
          <button onClick={() => setIsCartOpen(true)} className="relative">
            <ShoppingCart size={28} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#E8001C] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-0 z-[200] bg-black p-8 flex flex-col gap-8"
          >
            <div className="flex justify-between items-center">
              <Logo />
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={40} />
              </button>
            </div>
            <div className="flex flex-col gap-6 font-heading text-4xl">
              <a href="#menu" onClick={() => setIsMobileMenuOpen(false)}>MENU</a>
              <a href="#combos" onClick={() => setIsMobileMenuOpen(false)}>COMBOS</a>
              <a href="#sunday" onClick={() => setIsMobileMenuOpen(false)}>SUNDAY LUNCH</a>
              <button 
                onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }}
                className="text-left"
              >
                VIEW ORDER ({cartCount})
              </button>
            </div>
            <button 
              onClick={() => { setIsCheckoutOpen(true); setIsMobileMenuOpen(false); }}
              className="mt-auto bg-[#E8001C] text-white py-4 text-2xl font-heading"
            >
              ORDER VIA WHATSAPP
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO --- */}
      <section className="relative h-[85vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#000_100%)] opacity-80" />
        
        {/* Sparks Animation */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '100vh', opacity: 0 }}
              animate={{ 
                y: '-10vh', 
                opacity: [0, 1, 0],
                x: Math.random() * 100 + 'vw'
              }}
              transition={{ 
                duration: 2 + Math.random() * 3, 
                repeat: Infinity,
                delay: Math.random() * 5
              }}
              className="absolute w-1 h-1 bg-[#FFD700] rounded-full blur-[1px]"
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          className="absolute top-10 right-10 md:top-20 md:right-20 w-24 h-24 md:w-32 md:h-32 bg-[#FFD700] rounded-full flex items-center justify-center text-black font-heading text-center leading-tight p-2 shadow-[0_0_30px_rgba(255,215,0,0.4)] animate-pulse"
        >
          FULLY<br />LICENSED
        </motion.div>

        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative z-10 text-5xl md:text-8xl font-heading leading-none mb-4"
        >
          SERIOUSLY GOOD FOOD.<br />
          <span className="text-[#E8001C]">SERIOUSLY BIG PORTIONS.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 text-xl md:text-2xl max-w-2xl mb-8 opacity-80"
        >
          Birchleigh's Favourite Roadhouse Since Day One
        </motion.p>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="relative z-10 flex flex-col md:flex-row gap-4 w-full md:w-auto px-8"
        >
          <a href="#menu" className="bg-[#E8001C] text-white px-12 py-4 font-heading text-2xl hover:scale-105 transition-transform">
            BUILD YOUR ORDER
          </a>
          <a href="#ubereats" className="bg-black border-2 border-white text-white px-12 py-4 font-heading text-2xl hover:bg-white hover:text-black transition-all">
            ORDER ON UBER EATS
          </a>
        </motion.div>

        <div className="absolute bottom-0 w-full bg-[#E8001C] py-2 overflow-hidden border-t-4 border-white">
          <div className="flex whitespace-nowrap animate-marquee font-heading text-2xl text-white">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8">⚡ FLASH YOUR LIGHTS FOR SERVICE ⚡</span>
            ))}
          </div>
        </div>
      </section>

      {/* --- SPECIALS TICKER --- */}
      <div className="bg-[#FFD700] py-2 overflow-hidden border-b-2 border-black">
        <div className="flex whitespace-nowrap animate-marquee-fast font-heading text-xl text-[#E8001C]">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="mx-8">
              🍕 Buy Any 2 Large Pizzas + FREE 2L Coke — R208 | 🍕 Double Large Pizza Mania — Buy Any 2 for R172 | 🍔 Dagwood Burger with Chips & 440ml Coke — R114 | 🍗 Family Deal: 8x Riblets + 5x Wings with Chips — R225
            </span>
          ))}
        </div>
      </div>

      {/* --- MENU SECTION --- */}
      <section id="menu" className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-8xl font-heading text-center mb-12">THE MENU</h2>
          
          {/* Categories Tabs */}
          <div className="flex overflow-x-auto pb-4 gap-4 mb-12 no-scrollbar sticky top-[80px] z-50 bg-black/90 backdrop-blur-md py-4">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "whitespace-nowrap px-6 py-2 font-heading text-xl border-2 transition-all",
                  activeCategory === cat 
                    ? "bg-[#E8001C] border-[#E8001C] text-white" 
                    : "bg-[#1a1a1a] border-[#333] text-gray-400 hover:border-gray-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MENU_DATA.filter(item => item.category === activeCategory).map(item => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#1a1a1a] border border-[#333] rounded-lg overflow-hidden group hover:border-[#E8001C] hover:shadow-[0_0_20px_rgba(232,0,28,0.2)] transition-all"
              >
                <div className="h-48 bg-gradient-to-br from-[#331111] to-[#111111] flex items-center justify-center text-6xl relative">
                  {item.emoji}
                  {item.popular && (
                    <span className="absolute top-4 left-4 bg-[#1B3FA0] text-white font-heading text-sm px-3 py-1 rounded-sm">POPULAR</span>
                  )}
                  {item.special && (
                    <span className="absolute top-4 left-4 bg-[#FFD700] text-black font-heading text-sm px-3 py-1 rounded-sm">SPECIAL</span>
                  )}
                </div>
                <div className="p-6 flex flex-col h-[calc(100%-12rem)]">
                  <h3 className="text-2xl font-heading mb-2 group-hover:text-[#E8001C] transition-colors">{item.name}</h3>
                  {item.description && <p className="text-gray-400 text-sm mb-4 flex-grow">{item.description}</p>}
                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-3xl font-heading text-[#E8001C]">R{item.price}</span>
                    <button 
                      onClick={() => addToCart(item)}
                      className="bg-[#E8001C] text-white p-2 rounded-sm hover:scale-110 transition-transform active:scale-90"
                    >
                      <Plus size={24} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SUNDAY LUNCH --- */}
      <section id="sunday" className="py-20 bg-[#1B3FA0] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-4 bg-[#FFD700]" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-7xl md:text-9xl font-heading text-[#FFD700] mb-4">SUNDAY LUNCH</h2>
          <p className="text-2xl font-heading mb-8">SERVED FROM 10:30AM | FREE DESSERT INCLUDED!</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {MENU_DATA.filter(i => i.category === 'SUNDAY LUNCH').map(item => (
              <div key={item.id} className="bg-white/10 backdrop-blur-sm border-2 border-dashed border-[#FFD700] p-8 rounded-2xl">
                <h3 className="text-4xl font-heading mb-2">{item.name}</h3>
                <p className="text-lg opacity-80 mb-6">{item.description}</p>
                <div className="text-5xl font-heading text-[#FFD700] mb-6">R{item.price}</div>
                <button 
                  onClick={() => addToCart(item)}
                  className="bg-[#FFD700] text-black w-full py-4 font-heading text-2xl hover:scale-105 transition-transform"
                >
                  ADD TO ORDER +
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section className="py-20 bg-white text-black">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {[
            { icon: <Zap className="text-[#E8001C]" />, title: 'Freshly Prepared' },
            { icon: <Star className="text-[#E8001C]" />, title: 'Monster Portions' },
            { icon: <MapPin className="text-[#E8001C]" />, title: 'Drive-In Style' },
            { icon: <Music2 className="text-[#E8001C]" />, title: 'Kids Play Lane' },
            { icon: <Check className="text-[#E8001C]" />, title: 'Fully Licensed' },
            { icon: <ShoppingCart className="text-[#E8001C]" />, title: 'Delivery Available' },
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl">
                {item.icon}
              </div>
              <h4 className="font-heading text-xl leading-tight">{item.title}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-20 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev, i) => (
              <div key={i} className="bg-[#1a1a1a] p-8 rounded-lg border border-[#333]">
                <div className="flex text-[#FFD700] mb-4">
                  {[...Array(rev.rating)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <p className="text-lg italic mb-6 opacity-80">"{rev.text}"</p>
                <div className="font-heading text-xl text-[#E8001C]">{rev.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CONTACT & LOCATION --- */}
      <section className="py-20 bg-black border-t-2 border-[#333]">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-5xl font-heading mb-8 text-[#E8001C]">VISIT US</h2>
            <div className="space-y-6 text-xl">
              <div className="flex items-start gap-4">
                <MapPin className="text-[#E8001C] shrink-0 mt-1" />
                <p>Cnr Elgin & Olienhout Str, Birchleigh, Kempton Park</p>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-[#E8001C] shrink-0 mt-1" />
                <div>
                  <p>(011) 972-2821</p>
                  <p>(011) 391 1764</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="text-[#E8001C] shrink-0 mt-1" />
                <div>
                  <p>Sun–Thurs: 9:00am – 9:00pm</p>
                  <p>Fri & Sat: 9:00am – Till Late</p>
                </div>
              </div>
            </div>
            <div className="mt-8 p-4 border-2 border-dashed border-[#E8001C] text-center font-heading text-2xl">
              🚗 FLASH YOUR LIGHTS FOR SERVICE 🚗
            </div>
            <div className="flex gap-4 mt-8">
              <a href="#" className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#E8001C] transition-colors"><Facebook /></a>
              <a href="#" className="w-12 h-12 bg-[#1a1a1a] rounded-full flex items-center justify-center hover:bg-[#E8001C] transition-colors"><Instagram /></a>
            </div>
          </div>
          <div className="h-[400px] rounded-lg overflow-hidden border-4 border-[#1a1a1a]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3584.6626647240366!2d28.2405626!3d-26.044569!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e95146d9f3f3e1b%3A0xe5a3e1435f3d32a9!2sBurger%20Lane%20Roadhouse!5e0!3m2!1sen!2sza!4v1700000000000" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-12 bg-black border-t-8 border-[#E8001C] text-center px-4">
        <Logo className="items-center mb-8" />
        <p className="text-gray-500 text-sm max-w-2xl mx-auto mb-8">
          Promotion valid while stocks last. T's & C's apply. Specials subject to change without notice. All images for illustration purposes only.
        </p>
        <p className="text-gray-400 font-heading text-xl">© 2025 BURGER LANE ROADHOUSE</p>
      </footer>

      {/* --- CART DRAWER --- */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-[300] bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-md z-[301] bg-[#1a1a1a] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-[#333] flex justify-between items-center">
                <h2 className="text-4xl font-heading">YOUR ORDER 🛒</h2>
                <button onClick={() => setIsCartOpen(false)} className="hover:text-[#E8001C]"><X size={32} /></button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-20 opacity-50">
                    <ShoppingCart size={64} className="mx-auto mb-4" />
                    <p className="text-xl font-heading">YOUR CART IS EMPTY</p>
                  </div>
                ) : (
                  cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center gap-4 border-b border-[#333] pb-4">
                      <div className="flex-grow">
                        <h4 className="font-bold">{item.name}</h4>
                        <div className="text-[#E8001C] font-heading text-xl">R{item.price * item.quantity}</div>
                      </div>
                      <div className="flex items-center gap-3 bg-black px-3 py-1 rounded-full border border-[#333]">
                        <button onClick={() => updateQuantity(item.id, -1)} className="hover:text-[#E8001C]"><Minus size={16} /></button>
                        <span className="font-bold min-w-[20px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, 1)} className="hover:text-[#E8001C]"><Plus size={16} /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-500 hover:text-red-500"><Trash2 size={20} /></button>
                    </div>
                  ))
                )}
              </div>

              <div className="p-6 bg-black border-t border-[#333]">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-2xl font-heading">SUBTOTAL:</span>
                  <span className="text-4xl font-heading text-[#E8001C]">R{subtotal}</span>
                </div>
                <div className="space-y-3">
                  <button 
                    disabled={cart.length === 0}
                    onClick={() => setIsCheckoutOpen(true)}
                    className="w-full bg-[#25D366] text-white py-4 font-heading text-2xl hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:hover:scale-100"
                  >
                    SEND ORDER VIA WHATSAPP
                  </button>
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={clearCart} className="bg-gray-800 text-gray-400 py-2 font-heading text-lg hover:bg-gray-700">CLEAR ORDER</button>
                    <button onClick={() => setIsCartOpen(false)} className="border border-[#E8001C] text-[#E8001C] py-2 font-heading text-lg hover:bg-[#E8001C] hover:text-white transition-colors">CONTINUE ADDING</button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --- CHECKOUT MODAL --- */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <div className="fixed inset-0 z-[400] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCheckoutOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-lg bg-white text-black rounded-xl p-8 overflow-y-auto max-h-[90vh]"
            >
              <button 
                onClick={() => setIsCheckoutOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-black"
              >
                <X size={32} />
              </button>

              <h2 className="text-4xl font-heading text-[#E8001C] mb-8">ORDER DETAILS</h2>

              <div className="space-y-6">
                {/* Step 1: Order Type */}
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setOrderDetails(prev => ({ ...prev, type: 'COLLECTION' }))}
                    className={cn(
                      "py-4 font-heading text-2xl border-2 transition-all",
                      orderDetails.type === 'COLLECTION' ? "bg-[#E8001C] border-[#E8001C] text-white" : "bg-gray-100 border-gray-200 text-gray-400"
                    )}
                  >
                    🚗 COLLECTION
                  </button>
                  <button 
                    onClick={() => setOrderDetails(prev => ({ ...prev, type: 'DELIVERY' }))}
                    className={cn(
                      "py-4 font-heading text-2xl border-2 transition-all",
                      orderDetails.type === 'DELIVERY' ? "bg-[#E8001C] border-[#E8001C] text-white" : "bg-gray-100 border-gray-200 text-gray-400"
                    )}
                  >
                    🛵 DELIVERY
                  </button>
                </div>

                {/* Step 2: Details */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold mb-1">NAME *</label>
                    <input 
                      type="text" 
                      value={orderDetails.name}
                      onChange={e => setOrderDetails(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full border-2 border-gray-200 p-3 rounded-md focus:border-[#E8001C] outline-none"
                      placeholder="Your Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold mb-1">PHONE NUMBER *</label>
                    <input 
                      type="tel" 
                      value={orderDetails.phone}
                      onChange={e => setOrderDetails(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full border-2 border-gray-200 p-3 rounded-md focus:border-[#E8001C] outline-none"
                      placeholder="082 123 4567"
                    />
                  </div>
                  {orderDetails.type === 'DELIVERY' && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}>
                      <label className="block text-sm font-bold mb-1">DELIVERY ADDRESS *</label>
                      <textarea 
                        value={orderDetails.address}
                        onChange={e => setOrderDetails(prev => ({ ...prev, address: e.target.value }))}
                        className="w-full border-2 border-gray-200 p-3 rounded-md focus:border-[#E8001C] outline-none h-24"
                        placeholder="Street, Suburb, etc."
                      />
                    </motion.div>
                  )}
                  <div>
                    <label className="block text-sm font-bold mb-1">SPECIAL INSTRUCTIONS</label>
                    <textarea 
                      value={orderDetails.notes}
                      onChange={e => setOrderDetails(prev => ({ ...prev, notes: e.target.value }))}
                      className="w-full border-2 border-gray-200 p-3 rounded-md focus:border-[#E8001C] outline-none h-20"
                      placeholder="e.g. No onions, extra sauce..."
                    />
                  </div>
                </div>

                {/* Summary */}
                <div className="bg-gray-100 p-6 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold">SUBTOTAL:</span>
                    <span className="text-2xl font-heading text-[#E8001C]">R{subtotal}</span>
                  </div>
                  <p className="text-xs text-gray-500">
                    {orderDetails.type === 'DELIVERY' ? '* Delivery fee to be confirmed by restaurant.' : '* Please collect from Cnr Elgin & Olienhout Str.'}
                  </p>
                </div>

                <button 
                  onClick={handleWhatsAppSend}
                  className="w-full bg-[#25D366] text-white py-4 font-heading text-3xl hover:scale-[1.02] transition-transform shadow-lg"
                >
                  CONFIRM & SEND TO WHATSAPP
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- FLOATING ACTION BUTTONS --- */}
      <div className="fixed bottom-6 left-6 right-6 z-[150] flex justify-between pointer-events-none lg:hidden">
        <a 
          href="https://wa.me/27119722821" 
          className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl pointer-events-auto active:scale-90 transition-transform"
        >
          <Music2 size={32} />
        </a>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="bg-[#E8001C] text-white px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl pointer-events-auto active:scale-90 transition-transform font-heading text-xl"
        >
          VIEW ORDER
          <span className="bg-white text-[#E8001C] w-6 h-6 flex items-center justify-center rounded-full text-sm font-bold">
            {cartCount}
          </span>
        </button>
      </div>
    </div>
  );
}
