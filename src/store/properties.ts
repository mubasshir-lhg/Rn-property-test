import { create } from 'zustand';
import { Property } from '../types/property';
import { generateProperties } from '../mocks/properties';

interface PropertiesState {
    properties: Property[];
    isLoading: boolean;
    error: string | null;
    fetchProperties: () => Promise<void>;
    toggleFavorite: (id: number) => void;
}

export const usePropertiesStore = create<PropertiesState>((set) => ({
    properties: [],
    isLoading: false,
    error: null,

    fetchProperties: async () => {
        set({ isLoading: true, error: null });
        try {
            await new Promise<void>((resolve) => setTimeout(resolve, 500));

            const fetchedProperties = generateProperties(20);

            set({
                properties: fetchedProperties,
                isLoading: false,
                error: null,
            });
        } catch (error) {
            set({
                isLoading: false,
                error: error instanceof Error ? error.message : 'Failed to fetch properties',
            });
        }
    },

    toggleFavorite: (id: number) => {
        set((state) => ({
            properties: state.properties.map((property) =>
                property.id === id
                    ? { ...property, isFavorite: !property.isFavorite }
                    : property
            ),
        }));
    },
}));
