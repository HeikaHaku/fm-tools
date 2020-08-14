export interface ShopModel {
  name: string;
  inventory: ItemModel[];
}

export interface ItemModel {
  name: string;
  description: string;
  price: number;
  limit: number;
}
