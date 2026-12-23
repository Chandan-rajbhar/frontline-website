import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';
import PageHero from '../components/PageHero';

const SHOP_PRODUCTS = [
  {
    id: 'rave-oriole-antique-silver',
    title: 'RAVE/ORIOLE ANTIQUE SILVER 2 INCH CHALLENGE COIN',
    regularPrice: 20.0,
    price: 10.0,
    onSale: true,
    action: 'READ MORE',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/12/20261207_164329-300x300.jpg',
    desc: 'Antique silver 2-inch Baltimore-inspired challenge coin featuring detailed dual-sided relief.',
  },
  {
    id: 'thank-a-first-responder',
    title: 'THANK A FIRST RESPONDER CHALLENGE COIN',
    regularPrice: 25.0,
    price: 10.0,
    onSale: true,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/11/20261110_161216-300x300.jpg',
    desc: 'Honoring police, fire, and EMS personnel who serve our communities every day.',
  },
  {
    id: 'raven-oriole-bird-baltimore',
    title: 'RAVEN/ORIOLE BIRD BALTIMORE CHALLENGE COIN',
    regularPrice: 25.0,
    price: 10.0,
    onSale: true,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/11/20261105_150922-300x300.jpg',
    desc: 'Custom Baltimore Raven and Oriole commemorative challenge coin with rich enamel colors.',
  },
  {
    id: 'saint-michael-police-protection',
    title: '🛡️ HONOR THE COURAGE. CARRY THE FAITH. OUR SAINT MICHAEL POLICE PROTECTION COIN.',
    regularPrice: 15.0,
    price: 15.0,
    onSale: false,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/11/20261105_110941-300x300.jpg',
    desc: 'Saint Michael Police Protection challenge coin crafted to honor courage and faith.',
  },
  {
    id: 'first-responder-stocking-stuffer',
    title: 'FIRST RESPONDER ORNAMENT STOCKING STUFFER!!',
    regularPrice: 19.5,
    price: 19.5,
    onSale: false,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/11/file_000000006750820c8c597fb7540035e0-1-300x300.png.webp',
    desc: 'Limited-edition First Responder Ornament Stocking Stuffer gift coin.',
  },
  {
    id: 'breast-cancer-awareness',
    title: 'LIMITED-EDITION 2.25” BREAST CANCER AWARENESS COMMEMORATIVE CHALLENGE COIN.',
    regularPrice: 20.0,
    price: 20.0,
    onSale: false,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/10/breast-cancer2-300x300.jpg.webp',
    desc: '2.25-inch limited-edition Breast Cancer Awareness commemorative challenge coin.',
  },
  {
    id: 'white-2026-fifa',
    title: 'WHITE 2026 FIFA CHALLENGE COIN',
    regularPrice: 50.0,
    price: 22.0,
    onSale: true,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/20260627_132731-300x300.jpg',
    desc: 'White edition 2026 FIFA commemorative soccer challenge coin.',
  },
  {
    id: '2026-fifa-soccer-antique-nickel',
    title: '2026 FIFA SOCCER CHALLENGE COIN ANTIQUE NICKLE FINISH',
    regularPrice: 22.0,
    price: 22.0,
    onSale: false,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/06/20260623_173726-300x300.jpg',
    desc: '2026 FIFA soccer challenge coin in classic antique nickel finish.',
  },
  {
    id: 'cancer-support-coin',
    title: 'CANCER SUPPORT COIN',
    regularPrice: 15.0,
    price: 15.0,
    onSale: false,
    action: 'Add to cart',
    img: 'https://www.frontlinecoinsusa.com/wp-content/uploads/2026/04/imgi_22_20240515_174644-1536x2048-1-300x300.jpg.webp',
    desc: 'Commemorative Cancer Support challenge coin.',
  },
];

const SHOP_FAQS = [
  {
    q: 'Can I customize any coin I see in the shop?',
    a: 'Yes! You can order in-stock coins directly or request a custom variation for your department, unit, or fundraiser.',
  },
  {
    q: 'Do you offer bulk pricing?',
    a: 'Yes, bulk discounts are available for departments, nonprofits, and event organizers.',
  },
  {
    q: 'How long does shipping take?',
    a: 'In-stock shop items ship promptly, typically within a few business days.',
  },
  {
    q: 'Do you ship Nationwide?',
    a: 'Yes, we ship across all 50 U.S. states.',
  },
];

export default function Shop() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setCartOpen(true);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="w-full">
      <PageHero
        h1="SHOP"
        h2="SHOP CHALLENGE COINS"
        bgImage="https://www.frontlinecoinsusa.com/wp-content/uploads/2026/03/camouflage-green-dark.png"
      />

      {/* Floating Cart Button */}
      <div className="max-w-[1300px] mx-auto px-6 pt-8 flex justify-end">
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="inline-flex items-center gap-2 bg-[#4b5320] text-white px-5 py-2.5 rounded-[8px] font-oswald text-[16px] uppercase hover:bg-[#343916] transition-colors"
        >
          <ShoppingCart className="w-4 h-4 text-[#ffcd01]" />
          <span>Cart ({totalItems})</span>
        </button>
      </div>

      {/* Product Grid (9 WooCommerce Products) */}
      <section className="w-full bg-white px-6 md:px-[71.25px] py-12">
        <div className="max-w-[1300px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SHOP_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="border border-gray-200 bg-white flex flex-col justify-between p-5 relative"
            >
              {product.onSale && (
                <span className="absolute top-3 left-3 bg-[#4b5320] text-[#ffcd01] font-oswald text-[13px] uppercase px-3 py-1">
                  Sale!
                </span>
              )}
              <div>
                <div
                  onClick={() => setSelectedProduct(product)}
                  className="w-full aspect-square bg-[#f7f7f7] mb-4 overflow-hidden cursor-pointer flex items-center justify-center"
                >
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3
                  onClick={() => setSelectedProduct(product)}
                  className="font-oswald text-[18px] font-medium text-[#353434] leading-snug mb-3 cursor-pointer hover:text-[#4b5320]"
                >
                  {product.title}
                </h3>
                <div className="font-sans text-[17px] mb-5">
                  {product.onSale ? (
                    <div className="flex items-center gap-2">
                      <span className="line-through text-gray-400">
                        ${product.regularPrice.toFixed(2)}
                      </span>
                      <span className="font-bold text-[#4b5320]">
                        ${product.price.toFixed(2)}
                      </span>
                    </div>
                  ) : (
                    <span className="font-bold text-[#4b5320]">${product.price.toFixed(2)}</span>
                  )}
                </div>
              </div>

              {product.action === 'READ MORE' ? (
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="w-full py-3 bg-[#343916] text-white font-oswald text-[14px] uppercase tracking-wider hover:bg-[#4b5320] transition-colors"
                >
                  READ MORE
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="w-full py-3 bg-[#ffcd01] text-[#343916] border-2 border-[#0c0b0b] font-oswald text-[14px] font-semibold uppercase tracking-wider hover:bg-[#f2c200] transition-colors"
                >
                  Add to cart
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Shop Challenge Coins & Custom Designs */}
      <section className="w-full bg-[#343916] text-white px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1150px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[56px] font-normal text-[#ffcd01] mb-5">
            Shop Challenge Coins &amp; Custom Designs
          </h2>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-4">
            Browse our ready-to-ship commemorative challenge coins or partner with us to create a
            one-of-a-kind design for your department, unit, or fundraiser.
          </p>
          <p className="font-sans text-[17px] text-[#f0f0f0] leading-[1.7] mb-8">
            Every custom order includes free unlimited design revisions, zero mold fees, and fast
            production.
          </p>
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[220px] h-[52px]">
            CONTACT US
          </Link>
        </div>
      </section>

      {/* 4 Shop FAQs */}
      <section className="w-full bg-[#f0f0f0] px-6 md:px-[71.25px] py-[71.25px]">
        <div className="max-w-[1050px] mx-auto">
          <h2 className="font-oswald text-[40px] md:text-[54px] font-normal text-[#4b5320] mb-8">
            FAQs
          </h2>
          <div className="space-y-3">
            {SHOP_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left bg-[#4b5320] text-[#ffcd01]"
                  >
                    <span className="font-oswald text-[21px] font-normal">{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 py-4 bg-white">
                      <p className="font-sans text-[17px] text-[#353434]">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTAs */}
      <section className="w-full bg-[#1b252f] px-6 py-[71.25px] text-center">
        <div className="max-w-[900px] mx-auto flex flex-wrap items-center justify-center gap-5">
          <Link to="/contact-frontline-coins-usa/" className="fl-btn-gold w-[230px] h-[52px]">
            CONTACT US
          </Link>
          <Link to="/get-a-quote" className="fl-btn-gold w-[240px] h-[52px]">
            GET A FREE QUOTE
          </Link>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-[680px] w-full p-6 relative shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <img
                src={selectedProduct.img}
                alt={selectedProduct.title}
                className="w-full aspect-square object-cover bg-gray-100"
              />
              <div>
                <h3 className="font-oswald text-[22px] text-[#343916] mb-2">
                  {selectedProduct.title}
                </h3>
                <p className="font-sans text-[20px] font-bold text-[#4b5320] mb-3">
                  ${selectedProduct.price.toFixed(2)}
                </p>
                <p className="font-sans text-[15px] text-[#404040] mb-6">{selectedProduct.desc}</p>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="fl-btn-gold w-full h-[48px]"
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-white w-full max-w-[400px] h-full flex flex-col p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4 mb-4">
              <h3 className="font-oswald text-[24px] text-[#343916] uppercase">Your Cart</h3>
              <button type="button" onClick={() => setCartOpen(false)}>
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto space-y-4">
              {cart.length === 0 ? (
                <p className="font-sans text-[15px] text-gray-500">Your cart is currently empty.</p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3 border-b pb-3">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-16 h-16 object-cover bg-gray-100 shrink-0"
                    />
                    <div className="flex-1">
                      <p className="font-oswald text-[14px] text-[#343916] leading-tight mb-1">
                        {item.title}
                      </p>
                      <p className="font-sans text-[14px] font-semibold text-[#4b5320]">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1 border rounded"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-sans text-[13px] px-1">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1 border rounded"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -item.qty)}
                          className="ml-auto text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cart.length > 0 && (
              <div className="border-t pt-4 mt-4">
                <div className="flex justify-between font-oswald text-[20px] text-[#343916] mb-4">
                  <span>Subtotal:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <Link
                  to="/get-a-quote"
                  onClick={() => setCartOpen(false)}
                  className="fl-btn-gold w-full h-[48px]"
                >
                  Proceed to Order Inquiry
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
