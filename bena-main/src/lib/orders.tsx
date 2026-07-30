"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { CartItem } from "@/lib/cart";

export type OrderStatus =
  | "confirmed"
  | "preparing"
  | "shipped"
  | "delivered"
  | "ready"
  | "picked";

export type Order = {
  id: string;
  name: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  total: number;
  paymentMethod: string;
  deliver: boolean;
  address?: string;
  pickupLocation?: string;
  sellerPhone?: string;
  clientPhone?: string;
  status: OrderStatus;
  createdAt: number;
};

const DELIVERY_STEPS: { key: OrderStatus; label: string }[] = [
  { key: "confirmed", label: "Confirmée" },
  { key: "preparing", label: "En préparation" },
  { key: "shipped", label: "Expédiée" },
  { key: "delivered", label: "Livrée" },
];

const PICKUP_STEPS: { key: OrderStatus; label: string }[] = [
  { key: "confirmed", label: "Confirmée" },
  { key: "preparing", label: "En préparation" },
  { key: "ready", label: "Prête" },
  { key: "picked", label: "Récupérée" },
];

export function getOrderSteps(deliver: boolean) {
  return deliver ? DELIVERY_STEPS : PICKUP_STEPS;
}

type OrdersContextValue = {
  orders: Order[];
  addOrder: (order: Omit<Order, "id" | "status" | "createdAt">) => void;
  updateOrder: (id: string, patch: Partial<Order>) => void;
  cancelOrder: (id: string) => void;
  clearOrders: () => void;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

const STORAGE_KEY = "bena.orders";

function readInitialOrders(): Order[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Order[]) : [];
  } catch {
    return [];
  }
}

function makeId() {
  return `CMD-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 90 + 10)}`;
}

export function canModifyOrder(status: OrderStatus) {
  return status === "confirmed" || status === "preparing";
}

export function canCancelOrder(status: OrderStatus) {
  return status === "confirmed" || status === "preparing";
}

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(readInitialOrders);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      /* ignore */
    }
  }, [orders]);

  const addOrder = useCallback((order: Omit<Order, "id" | "status" | "createdAt">) => {
    setOrders((prev) => [
      { ...order, id: makeId(), status: "confirmed", createdAt: Date.now() },
      ...prev,
    ]);
  }, []);

  const updateOrder = useCallback((id: string, patch: Partial<Order>) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, ...patch } : o))
    );
  }, []);

  const cancelOrder = useCallback((id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const clearOrders = useCallback(() => setOrders([]), []);

  return (
    <OrdersContext.Provider value={{ orders, addOrder, updateOrder, cancelOrder, clearOrders }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders doit être utilisé dans un OrdersProvider");
  return ctx;
}
