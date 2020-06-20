export default interface ShopModel {
  name: string;
  inventory: InventoryModel[];
}

export interface InventoryModel {
  name: string;
  price: number;
  limit: number;
}
