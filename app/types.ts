export type ProductType = {
    id: number;
    name: string;
    short_description: string;
    description: string;
    price: number;
    sizes: string[];
    colors: string[];
    images: Record<string, string>;

};

export type ProductsType = ProductType[];