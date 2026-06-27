export type Product = {
  id: string;
  name: string;
  category: string;
  description: string | null;
  price: number;
  image_url: string | null;
  fabric: string | null;
  color: string | null;
  in_stock: boolean;
  created_at: string;
};

export type CartItem = {
  id: string;
  quantity: number;
  products: Product;
};

export type Order = {
  id: string;
  full_name: string;
  address: string;
  city: string;
  postal_code: string;
  phone: string;
  total: number;
  status: string;
  created_at: string;
  order_items: OrderItem[];
};

export type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image_url: string | null;
};
