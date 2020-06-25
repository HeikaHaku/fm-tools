export default interface ShopModel {
  name: string;
  inventory: ItemModel[];
}

export interface ItemModel {
  name: string;
  price: number;
  limit: number;
}
