import { faker } from '@faker-js/faker';
import { Property } from '../types/property';

const generateProperty = (id: number): Property => {
    const isForSale = faker.datatype.boolean({ probability: 0.5 });
    const price = isForSale
        ? `$${faker.number.int({ min: 150000, max: 2500000 }).toLocaleString()}`
        : `$${faker.number.int({ min: 800, max: 5000 })} / month`;

    const bedrooms = faker.number.int({ min: 1, max: 5 });
    const bathrooms = faker.number.int({ min: 1, max: bedrooms + 1 });

    const baseSize = bedrooms * 400;
    const size = faker.number.int({ min: baseSize, max: baseSize + 800 });

    return {
        id,
        image: `https://picsum.photos/seed/property-${id}/400/300`,
        price,
        location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
        bedrooms,
        bathrooms,
        size: `${size.toLocaleString()} sqft`,
    };
};

export const generateProperties = (count: number = 20): Property[] => {
    faker.seed(42); // Consistent data seed
    return Array.from({ length: count }, (_, index) => generateProperty(index + 1));
};

export const properties: Property[] = generateProperties(20);
