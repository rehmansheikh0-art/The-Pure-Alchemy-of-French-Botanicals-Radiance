/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PRODUCTS } from './data/products';
import { REVIEWS } from './data/reviews';
import { Product, CartItem, WishlistItem, Review, ToastMessage, Currency } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { ShopSection } from './components/ShopSection';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { SkinRoutineQuizModal } from './components/SkinRoutineQuizModal';
import { AboutBrand } from './components/AboutBrand';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ReviewsSection } from './components/ReviewsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

export default function App() {
  // State Initialization
  const [products] = useState<Product[]>(PRODUCTS);
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('lumera_reviews');
    return saved ? JSON.parse(saved) : REVIEWS;
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('lumera_cart');
    return saved ? JSON.parse(saved) : [
      {
        product: PRODUCTS[0],
        quantity: 1,
        selectedSize: '30ml / 1.0 fl oz',
        calculatedPrice: PRODUCTS[0].price
      }
    ];
  });

  const [wishlist, setWishlist] = useState<WishlistItem[]>(() => {
    const saved = localStorage.getItem('lumera_wishlist');
    return saved ? JSON.parse(saved) : [
      { product: PRODUCTS[1], addedAt: new Date().toISOString() }
    ];
  });

  const [currency, setCurrency] = useState<Currency>('USD');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('home');

  // Modals & Drawers
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [checkoutDiscount, setCheckoutDiscount] = useState(0);
  const [checkoutPromoCode, setCheckoutPromoCode] = useState('');

  // Toast Notifications Stack
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('lumera_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('lumera_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('lumera_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Toast Dispatcher Helper
  const showToast = (
    type: ToastMessage['type'],
    title: string,
    message: string,
    image?: string
  ) => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastMessage = { id, type, title, message, image };
    setToasts((prev) => [...prev.slice(-3), newToast]); // keep max 4 on screen

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cart Operations
  const handleAddToCart = (
    product: Product,
    quantity: number = 1,
    size?: string,
    customPrice?: number
  ) => {
    const chosenSize = size || product.volume;
    const finalPrice = customPrice || product.price;

    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === chosenSize
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            quantity,
            selectedSize: chosenSize,
            calculatedPrice: finalPrice
          }
        ];
      }
    });

    showToast(
      'cart',
      'Added to Shopping Bag',
      `${quantity}x ${product.name} (${chosenSize}) added.`,
      product.image
    );
  };

  const handleUpdateCartQuantity = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((item) => !(item.product.id === productId && item.selectedSize === size))
    );
    showToast('info', 'Item Removed', 'Product removed from your shopping bag.');
  };

  // Wishlist Operations
  const wishlistIds = new Set(wishlist.map((w) => w.product.id));

  const handleToggleWishlist = (product: Product) => {
    if (wishlistIds.has(product.id)) {
      setWishlist((prev) => prev.filter((item) => item.product.id !== product.id));
      showToast('info', 'Removed from Wishlist', `${product.name} removed from your saved rituals.`);
    } else {
      setWishlist((prev) => [...prev, { product, addedAt: new Date().toISOString() }]);
      showToast('wishlist', 'Saved to Wishlist', `${product.name} saved to your bespoke list.`, product.image);
    }
  };

  const handleRemoveFromWishlist = (productId: string) => {
    setWishlist((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleMoveAllWishlistToCart = () => {
    wishlist.forEach((item) => {
      handleAddToCart(item.product, 1, item.product.volume, item.product.price);
    });
    setWishlist([]);
    showToast('success', 'Rituals Transferred', 'All wishlist items moved to your shopping bag.');
  };

  const handleShareWishlist = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('info', 'Wishlist Link Generated', 'Your bespoke wishlist link was copied to clipboard.');
  };

  // Skin Diagnostic Bundle Addition
  const handleAddBundleToCart = (bundleProducts: Product[]) => {
    bundleProducts.forEach((p) => {
      handleAddToCart(p, 1, p.volume, Math.round(p.price * 0.85)); // 15% bundle discount
    });
    setIsCartOpen(true);
    showToast('success', 'Bespoke Routine Added', '3-Step Ritual Trio added with 15% privilege.');
  };

  // Checkout Handlers
  const handleOpenCheckout = (discountPercent: number, promoCode: string) => {
    setCheckoutDiscount(discountPercent);
    setCheckoutPromoCode(promoCode);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = () => {
    setCartItems([]);
    showToast('success', 'Commande Confirmée', 'Your luxury parcel is being prepared in Paris.');
  };

  // Review Addition
  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
    showToast('success', 'Review Published', 'Thank you for sharing your botanical experience.');
  };

  // Total Item Counts
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalWishlistCount = wishlist.length;

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2D2926] flex flex-col selection:bg-[#D4AF37]/30 selection:text-[#2D2926]">
      {/* Sticky Main Navigation */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={totalWishlistCount}
        currency={currency}
        onCurrencyChange={setCurrency}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onSearchChange={setSearchQuery}
        onOpenQuiz={() => setIsQuizOpen(true)}
        activeSection={activeSection}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          heroProduct={products[0]}
          currency={currency}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onQuickView={(p) => setQuickViewProduct(p)}
          onOpenQuiz={() => setIsQuizOpen(true)}
        />

        {/* Featured Curations */}
        <FeaturedProducts
          products={products}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          onViewAll={() => {
            const el = document.getElementById('shop');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Complete Interactive Shop */}
        <ShopSection
          products={products}
          currency={currency}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onQuickView={(p) => setQuickViewProduct(p)}
          onAddToCart={(p) => handleAddToCart(p, 1)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        {/* About LUMÉRA Brand */}
        <AboutBrand />

        {/* Four Signature Pillars */}
        <WhyChooseUs />

        {/* Verified Customer Reviews */}
        <ReviewsSection
          reviews={reviews}
          onAddReview={handleAddReview}
        />

        {/* Newsletter Connoisseurs Invitation */}
        <NewsletterSection
          onNotify={(title, message) => showToast('success', title, message)}
        />

        {/* Concierge Contact Form & Flagships */}
        <ContactSection
          onNotify={(title, message) => showToast('success', title, message)}
        />
      </main>

      {/* Elegant Footer */}
      <Footer onOpenQuiz={() => setIsQuizOpen(true)} />

      {/* Interactive Drawers & Modals */}
      <ProductQuickViewModal
        product={quickViewProduct}
        currency={currency}
        isWishlisted={quickViewProduct ? wishlistIds.has(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(p, qty, size, calculatedPrice) => handleAddToCart(p, qty, size, calculatedPrice)}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        currency={currency}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onOpenCheckout={handleOpenCheckout}
        onExploreShop={() => {
          const el = document.getElementById('shop');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistItems={wishlist}
        currency={currency}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onAddToCart={(p) => handleAddToCart(p, 1)}
        onMoveAllToCart={handleMoveAllWishlistToCart}
        onShareWishlist={handleShareWishlist}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        currency={currency}
        discountPercent={checkoutDiscount}
        promoCode={checkoutPromoCode}
        onOrderComplete={handleOrderComplete}
      />

      <SkinRoutineQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        products={products}
        currency={currency}
        onAddBundleToCart={handleAddBundleToCart}
      />

      {/* Floating Animated Toast Stack */}
      <Toast toasts={toasts} onDismiss={handleDismissToast} />
    </div>
  );
}
