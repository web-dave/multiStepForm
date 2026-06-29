export interface Address {
  name: string;
  streetname: string;
  zip: number;
  city: string;
}

export interface DeliveryItem {
  name: string;
  category: string;
  weight: number;
}

export interface DeliveryService {
  name: string;
  price: number;
}

export interface Delivery {
  from: {
    name: string;
    streetname: string;
    zip: number;
    city: string;
  };
  to: {
    name: string;
    streetname: string;
    zip: number;
    city: string;
  };
  items: DeliveryItem[];
  service: DeliveryService;
}

export type EditableFormStep = 'from' | 'to' | 'items' | 'service';
export type FormStep = EditableFormStep | 'summary';

export type delivery = Delivery;
