export interface MenuItem {
  id: number;
  name: string;
  image: string;
  category: 'veg' | 'nonveg';
  subcategory: string;
  prices: price[];
  info: string;
}

export interface price {
  type: string;
  price: number;
}
