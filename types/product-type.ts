export interface Product {
  id: number;
  category_id: number;
  option_id: number | null;
  name: string;
  image: string;
  price: number;
  disabled_type: string[];
  tags: string[];
}

export interface Category {
  id: number;
  name: string;
}

export interface ProductOptionValue {
  code: string;
  label: string;
  extra_price: number;
}

export interface ProductOptions {
  sizes: ProductOptionValue[];
  types: ProductOptionValue[];
  sweetness: ProductOptionValue[];
}

export interface CafeOption {
  id: number;
  name: string;
  options: ProductOptions;
}

export interface CafeMenuData {
  products: Product[];
  categories: Category[];
  options: CafeOption[];
}
