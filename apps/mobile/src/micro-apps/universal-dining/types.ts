
export type WidgetType =
  | 'PROMO_CAROUSEL'
  | 'MICRO_APP_GRID';

export interface PromoBanner {
  bannerId: string;
  title: string;
  deepLink: string;
  imageUrl?: string;
}

export interface MicroAppItem {
  appId: string;
  name: string;
  icon: string;
  enabled: boolean;
}

export interface ShellWidget {
  id: string;
  type: WidgetType | string;
  data?: PromoBanner[];
  apps?: MicroAppItem[];
}

export interface ShellConfig {
  widgets: ShellWidget[];
}

export interface BookingField {
  field: string;
  label: string;
  type: 'number' | 'boolean' | 'select' | 'text';
  required: boolean;
  min?: number;
  max?: number;
  maxLength?: number;
  options?: string[];
}

export interface MenuItem {
  itemId: string;
  category: string;
  name: string;
  price: number;
  dietary: 'VEG' | 'NON_VEG';
  customizations?: string[];
}

export type FoodOrderMode = 'PRE_ORDER' | 'TABLE_ORDER';

export interface FoodOrderingConfig {
  enabled: boolean;
  modes: FoodOrderMode[];
  taxRate: number;
}

export interface Restaurant {
  venueId: string;
  name: string;
  category: string;
  locality: string;
  cuisine?: string[];
  supportsFoodOrder: boolean;
  foodOrdering?: FoodOrderingConfig;
  seatingOptions: string[];
  timeSlots: string[];
  bookingSchema: BookingField[];
  menu: MenuItem[];
}

export interface AppMockData {
  shellConfig: ShellConfig;
  restaurants: Restaurant[];
}
