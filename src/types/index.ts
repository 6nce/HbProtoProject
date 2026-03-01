
export interface Product {
    name: string;
    id: number;
    productType: string;
    price: number;
    description: string;
    productImage: string;
    discountPercentage?: number;
}

export interface SteamGame extends Product {
    genre: string;
    drm: string;
}

export interface Bundle extends Product {
    charity: string;
    numberOfItems: number;
    value: number;
}

export interface CartItem {
    item: Product;
    quantity: number;
}

export interface User {
    id: number;
    avatar: string;
    email: string;
    userName: string;
    permissions: 'admin' | 'user';
}

export interface Genre {
    name: string;
    id: number;
}

