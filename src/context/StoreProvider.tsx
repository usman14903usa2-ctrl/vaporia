"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import type { Product } from "@/lib/products";
import { site } from "@/lib/site";

/* ------------------------------------------------------------------ types */

export type CartLine = {
  key: string;
  slug: string;
  name: string;
  brand: string;
  price: number;
  qty: number;
  hue: number;
  icon: Product["icon"];
  options: Record<string, string>;
};

export type Account = {
  name: string;
  email: string;
  createdAt: string;
  points: number;
  ageVerified: boolean;
};

export type Order = {
  id: string;
  placedAt: string;
  total: number;
  status: "Processing" | "Dispatched" | "Delivered";
  lines: { name: string; qty: number; price: number }[];
};

type State = {
  cart: CartLine[];
  wishlist: string[];
  account: Account | null;
  orders: Order[];
  ageConfirmed: boolean;
  hydrated: boolean;
};

type Action =
  | { type: "hydrate"; payload: Partial<State> }
  | { type: "add"; line: CartLine }
  | { type: "setQty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clearCart" }
  | { type: "toggleWish"; slug: string }
  | { type: "signIn"; account: Account }
  | { type: "signOut" }
  | { type: "confirmAge" }
  | { type: "addOrder"; order: Order };

const initial: State = {
  cart: [],
  wishlist: [],
  account: null,
  orders: [],
  ageConfirmed: false,
  hydrated: false,
};

const STORAGE_KEY = "vapepuffs.store.v1";

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "hydrate":
      return { ...state, ...action.payload, hydrated: true };
    case "add": {
      const existing = state.cart.find((l) => l.key === action.line.key);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((l) =>
            l.key === action.line.key ? { ...l, qty: Math.min(99, l.qty + action.line.qty) } : l,
          ),
        };
      }
      return { ...state, cart: [...state.cart, action.line] };
    }
    case "setQty":
      return {
        ...state,
        cart: state.cart
          .map((l) => (l.key === action.key ? { ...l, qty: action.qty } : l))
          .filter((l) => l.qty > 0),
      };
    case "remove":
      return { ...state, cart: state.cart.filter((l) => l.key !== action.key) };
    case "clearCart":
      return { ...state, cart: [] };
    case "toggleWish":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.slug)
          ? state.wishlist.filter((s) => s !== action.slug)
          : [...state.wishlist, action.slug],
      };
    case "signIn":
      return { ...state, account: action.account };
    case "signOut":
      return { ...state, account: null };
    case "confirmAge":
      return { ...state, ageConfirmed: true };
    case "addOrder":
      return { ...state, orders: [action.order, ...state.orders], cart: [] };
    default:
      return state;
  }
}

/* ---------------------------------------------------------------- context */

type Ctx = State & {
  addToCart: (product: Product, qty: number, options: Record<string, string>) => void;
  setQty: (key: string, qty: number) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  signIn: (account: Account) => void;
  signOut: () => void;
  confirmAge: () => void;
  placeOrder: (total: number) => Order;
  itemCount: number;
  subtotal: number;
  shipping: number;
  total: number;
  toast: string | null;
  notify: (message: string) => void;
};

const StoreContext = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      dispatch({ type: "hydrate", payload: raw ? (JSON.parse(raw) as Partial<State>) : {} });
    } catch {
      dispatch({ type: "hydrate", payload: {} });
    }
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    const { cart, wishlist, account, orders, ageConfirmed } = state;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ cart, wishlist, account, orders, ageConfirmed }),
      );
    } catch {
      /* storage full or unavailable — the app still works, it just will not persist */
    }
  }, [state]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast((t) => (t === message ? null : t)), 2600);
  }, []);

  const addToCart = useCallback<Ctx["addToCart"]>(
    (product, qty, options) => {
      const key = `${product.slug}|${Object.entries(options)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => `${k}:${v}`)
        .join(",")}`;
      dispatch({
        type: "add",
        line: {
          key,
          slug: product.slug,
          name: product.name,
          brand: product.brand,
          price: product.price,
          qty,
          hue: product.hue,
          icon: product.icon,
          options,
        },
      });
      notify(`${product.name} added to your basket`);
    },
    [notify],
  );

  const subtotal = useMemo(
    () => state.cart.reduce((sum, l) => sum + l.price * l.qty, 0),
    [state.cart],
  );
  const itemCount = useMemo(() => state.cart.reduce((n, l) => n + l.qty, 0), [state.cart]);
  const shipping = subtotal === 0 || subtotal >= site.freeShippingThreshold ? 0 : 2.95;

  const placeOrder = useCallback<Ctx["placeOrder"]>(
    (orderTotal) => {
      const order: Order = {
        id: `VP-${Math.floor(100000 + Math.random() * 899999)}`,
        placedAt: new Date().toISOString().slice(0, 10),
        total: orderTotal,
        status: "Processing",
        lines: state.cart.map((l) => ({ name: l.name, qty: l.qty, price: l.price })),
      };
      dispatch({ type: "addOrder", order });
      return order;
    },
    [state.cart],
  );

  const value: Ctx = {
    ...state,
    addToCart,
    setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
    removeLine: (key) => dispatch({ type: "remove", key }),
    clearCart: () => dispatch({ type: "clearCart" }),
    toggleWishlist: (slug) => dispatch({ type: "toggleWish", slug }),
    signIn: (account) => dispatch({ type: "signIn", account }),
    signOut: () => dispatch({ type: "signOut" }),
    confirmAge: () => dispatch({ type: "confirmAge" }),
    placeOrder,
    itemCount,
    subtotal,
    shipping,
    total: subtotal + shipping,
    toast,
    notify,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
