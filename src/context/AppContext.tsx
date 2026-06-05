import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Page, BlogPost, CheckoutDetails } from '../types';
import { PRODUCTS } from '../data';

interface AppContextProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  activeProductId: string;
  setActiveProductId: (id: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, grindSize: string) => void;
  removeFromCart: (productId: string, grindSize: string) => void;
  updateCartQuantity: (productId: string, grindSize: string, q: number) => void;
  clearCart: () => void;
  checkoutDetails: CheckoutDetails;
  updateCheckoutDetails: (details: Partial<CheckoutDetails>) => void;
  selectedPost: BlogPost | null;
  setSelectedPost: (post: BlogPost | null) => void;
  selectedQuickViewProduct: Product | null;
  setSelectedQuickViewProduct: (product: Product | null) => void;
  wipeTrigger: boolean;
  isWiping: boolean;
  handleTileMidpoint: () => void;
  handleTileComplete: () => void;
}

const defaultCheckout: CheckoutDetails = {
  fullName: '',
  address: '',
  city: '',
  postalCode: '',
  country: '',
  email: '',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

const AppContext = createContext<AppContextProps | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState<Page>('home');
  const [targetPage, setTargetPage] = useState<Page | null>(null);
  const [wipeTrigger, setWipeTrigger] = useState(false);
  const [isWiping, setIsWiping] = useState(false);

  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS[0].id);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails>(defaultCheckout);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [selectedQuickViewProduct, setSelectedQuickViewProduct] = useState<Product | null>(null);

  const setCurrentPage = (destinationPage: Page) => {
    if (destinationPage === currentPage) return;
    setTargetPage(destinationPage);
    setWipeTrigger((prev) => !prev);
    setIsWiping(true);
  };

  const handleTileMidpoint = () => {
    if (targetPage) {
      setCurrentPageState(targetPage);
    }
  };

  const handleTileComplete = () => {
    setIsWiping(false);
    setTargetPage(null);
  };

  // Load cart from localStorage if present
  useEffect(() => {
    try {
      const stored = localStorage.getItem('grind_cart');
      if (stored) {
        setCart(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Error loading cart', e);
    }
  }, []);

  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    try {
      localStorage.setItem('grind_cart', JSON.stringify(newCart));
    } catch (e) {
      console.error('Error writing cart', e);
    }
  };

  const addToCart = (product: Product, quantity: number, grindSize: string) => {
    const existingIndex = cart.findIndex(
      (item) => item.product.id === product.id && item.grindSize === grindSize
    );
    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += quantity;
      saveCart(updated);
    } else {
      saveCart([...cart, { product, quantity, grindSize }]);
    }
  };

  const removeFromCart = (productId: string, grindSize: string) => {
    const updated = cart.filter(
      (item) => !(item.product.id === productId && item.grindSize === grindSize)
    );
    saveCart(updated);
  };

  const updateCartQuantity = (productId: string, grindSize: string, q: number) => {
    if (q <= 0) {
      removeFromCart(productId, grindSize);
      return;
    }
    const updated = cart.map((item) => {
      if (item.product.id === productId && item.grindSize === grindSize) {
        return { ...item, quantity: q };
      }
      return item;
    });
    saveCart(updated);
  };

  const clearCart = () => {
    saveCart([]);
    setCheckoutDetails(defaultCheckout);
  };

  const updateCheckoutDetails = (details: Partial<CheckoutDetails>) => {
    setCheckoutDetails((prev) => ({ ...prev, ...details }));
  };

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        activeProductId,
        setActiveProductId,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        checkoutDetails,
        updateCheckoutDetails,
        selectedPost,
        setSelectedPost,
        selectedQuickViewProduct,
        setSelectedQuickViewProduct,
        wipeTrigger,
        isWiping,
        handleTileMidpoint,
        handleTileComplete,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
