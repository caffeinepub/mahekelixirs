import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    stock: bigint;
    category: string;
    price: bigint;
}
export interface CartItem {
    productId: bigint;
    quantity: bigint;
}
export interface backendInterface {
    addContactMessage(name: string, email: string, message: string): Promise<void>;
    addToCart(userId: string, productId: bigint, quantity: bigint): Promise<void>;
    clearCart(userId: string): Promise<void>;
    getAllProducts(): Promise<Array<Product>>;
    getProductById(id: bigint): Promise<Product>;
    getProductsByCategory(category: string): Promise<Array<Product>>;
    viewCart(userId: string): Promise<Array<CartItem>>;
}
