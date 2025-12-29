interface Property {
    id: number;
    image: string;
    price: string;
    location: string;
    bedrooms: number;
    bathrooms: number;
    size: string;
    isFavorite?: boolean;
}

export type { Property };