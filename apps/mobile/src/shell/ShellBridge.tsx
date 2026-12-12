import React, {
  createContext,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { useAppSelector } from '@monorepo/state';

export type ShellEvent =
  | {
      type: 'BOOKING_COMPLETED';
      payload: { bookingId: string; restaurantName: string };
    }
  | {
      type: 'ORDER_SAVED';
      payload: {
        bookingId: string;
        orderMode: 'PRE_ORDER' | 'TABLE_ORDER';
        totalAmount: number;
      };
    };

type EventListener = (event: ShellEvent) => void;

class ShellEventBus {
  private listeners = new Set<EventListener>();

  subscribe(listener: EventListener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  publish(event: ShellEvent) {
    this.listeners.forEach((listener) => listener(event));
  }
}

interface ShellBridgeValue {
  session: {
    userId?: string;
    city?: string;
    authToken: string | null;
  };
  eventBus: ShellEventBus;
  activeEvent: ShellEvent | null;
  clearActiveEvent: () => void;
}

const ShellBridgeContext = createContext<ShellBridgeValue | null>(null);

export function ShellBridgeProvider({ children }: { children: ReactNode }) {
  const auth = useAppSelector((state) => state.auth);
  const eventBusRef = useRef(new ShellEventBus());
  const [activeEvent, setActiveEvent] = useState<ShellEvent | null>(null);

  React.useEffect(() => {
    return eventBusRef.current.subscribe(setActiveEvent);
  }, []);

  const value = useMemo<ShellBridgeValue>(
    () => ({
      session: {
        userId: auth.user?.id,
        city: auth.city ?? auth.user?.city,
        authToken: auth.token,
      },
      eventBus: eventBusRef.current,
      activeEvent,
      clearActiveEvent: () => setActiveEvent(null),
    }),
    [auth.token, auth.city, auth.user?.id, auth.user?.city, activeEvent],
  );

  return (
    <ShellBridgeContext.Provider value={value}>
      {children}
    </ShellBridgeContext.Provider>
  );
}

export function useShellBridge() {
  const context = useContext(ShellBridgeContext);
  if (!context) {
    throw new Error('useShellBridge must be used inside ShellBridgeProvider');
  }
  return context;
}
