import { create } from 'zustand';
import { Product, CartItem, Order, User, Review } from '../types';
import { generateProductDescription, generateProductImage } from '../services/geminiService';

interface StoreState {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  currentUser: User | null;
  reviews: Review[];
  notifications: string[];
  isGenerating: boolean;
  isGeneratingImage: boolean;
  initializeProducts: () => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: number) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  getCartTotal: () => number;
  placeOrder: () => void;
  generateDescription: (productName: string, category: string) => Promise<string>;
  generateImage: (productName: string, category: string) => Promise<string>;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  addReview: (text: string) => void;
}

const useStore = create<StoreState>((set, get) => ({
  products: [],
  cart: [],
  orders: [],
  currentUser: null,
  reviews: [],
  notifications: [],
  isGenerating: false,
  isGeneratingImage: false,

  initializeProducts: () => {
    const initialProducts: Product[] = [
      { id: 1, name: 'Wireless Headphones', price: 25000, description: 'High-fidelity wireless headphones with noise cancellation.', imageUrl: 'https://picsum.photos/seed/tech1/400/400', category: 'Electronics' },
      { id: 2, name: 'Classic T-Shirt', price: 7500, description: 'A comfortable and stylish 100% cotton t-shirt.', imageUrl: 'https://picsum.photos/seed/cloth1/400/400', category: 'Clothing' },
      { id: 3, name: 'Vitamin C Serum', price: 12000, description: 'Brightening and anti-aging serum for all skin types.', imageUrl: 'https://picsum.photos/seed/cream1/400/400', category: 'Beauty & Health' },
      { id: 4, name: 'Smartwatch', price: 85000, description: 'Track your fitness and stay connected on the go.', imageUrl: 'https://picsum.photos/seed/tech2/400/400', category: 'Electronics' },
      { id: 5, name: 'Denim Jeans', price: 18000, description: 'Classic slim-fit denim jeans for a timeless look.', imageUrl: 'https://picsum.photos/seed/cloth2/400/400', category: 'Clothing' },
      { id: 6, name: 'Moisturizing Cream', price: 9500, description: 'Hydrating face cream for a soft and supple skin.', imageUrl: 'https://picsum.photos/seed/cream2/400/400', category: 'Beauty & Health' },
    ];
    set({ products: initialProducts });
  },

  addProduct: (product) => {
    set((state) => ({
      products: [{ ...product, id: Date.now() }, ...state.products],
    }));
  },
  
  updateProduct: (updatedProduct) => {
    set((state) => ({
      products: state.products.map((p) =>
        p.id === updatedProduct.id ? updatedProduct : p
      ),
      cart: state.cart.map((item) =>
        item.id === updatedProduct.id
          ? { ...item, ...updatedProduct } // Keep quantity, update other details
          : item
      ),
    }));
  },

  deleteProduct: (productId) => {
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId),
      cart: state.cart.filter((item) => item.id !== productId), // Also remove from cart
    }));
  },

  addToCart: (product) => {
    const cart = get().cart;
    const existingItem = cart.find((item) => item.id === product.id);
    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      set({ cart: updatedCart });
    } else {
      set({ cart: [...cart, { ...product, quantity: 1 }] });
    }
  },

  removeFromCart: (productId) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
    } else {
      set((state) => ({
        cart: state.cart.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        ),
      }));
    }
  },

  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  placeOrder: () => {
    const { cart, getCartTotal, orders, notifications, currentUser } = get();
    if (cart.length === 0 || !currentUser) return;

    const total = getCartTotal();
    const newOrder: Order = {
      id: `ORDER-${Date.now()}`,
      userId: currentUser.id,
      items: cart,
      total: total,
      date: new Date(),
      status: 'Processing',
    };
    const notificationMessage = `✅ New Order #${newOrder.id.substring(6)} confirmed for ₦${total.toLocaleString()}.`;
    
    set(() => ({
      orders: [newOrder, ...orders],
      cart: [],
      notifications: [notificationMessage, ...notifications],
    }));
  },

  generateDescription: async (productName, category) => {
    set({ isGenerating: true });
    try {
      const description = await generateProductDescription(productName, category);
      return description;
    } finally {
      set({ isGenerating: false });
    }
  },

  generateImage: async (productName, category) => {
    set({ isGeneratingImage: true });
    try {
      const imageData = await generateProductImage(productName, category);
      return imageData;
    } finally {
      set({ isGeneratingImage: false });
    }
  },

  login: (email, password) => {
    const adminUser: User = { id: 1, email: 'jimoh9690@gmail.com', role: 'admin' };
    const regularUser: User = { id: 2, email: 'user@omni.shop', role: 'user' };

    if (email.toLowerCase() === adminUser.email && password === '@ayomi907') {
      set({ currentUser: adminUser });
      return true;
    }
    if (email.toLowerCase() === regularUser.email && password === 'user123') {
      set({ currentUser: regularUser });
      return true;
    }
    return false;
  },

  logout: () => {
    set({ currentUser: null, cart: [] });
  },
  
  addReview: (text: string) => {
    const { currentUser, reviews, notifications } = get();
    if (!currentUser) return;

    const newReview: Review = {
      id: Date.now(),
      userName: currentUser.email.split('@')[0],
      text,
      date: new Date(),
    };
    
    const notificationMessage = `📝 New review from ${newReview.userName}.`;

    set({ 
      reviews: [newReview, ...reviews],
      notifications: [notificationMessage, ...notifications],
    });
  },
}));

export default useStore;
