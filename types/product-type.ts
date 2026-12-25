export type Product = {
  option_id?: string;
  category_id: string;
  name: string;
  id: string;
  image: string;
  price: number;
  disabled_type: string[];
  tags?: string[];
};
