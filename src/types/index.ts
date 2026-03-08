export type ProductType = {
  id: string;
  name: string;
  description: string | null; // This allows the 'null' from Prisma
  price: number;
  image: string;
  stock: number;
  createdAt: Date;
  updatedAt: Date; // This must match your schema.prisma
};

export type CartItemType = {
  productId: string;
  quantity: number;
};