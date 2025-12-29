import { FC } from 'react';
import { StyleSheet, FlatList, ListRenderItem, ActivityIndicator, View, Text } from 'react-native';

import PropertyCard from '../property-card';
import { Property } from '../../types/property';
import { colors } from '../../constants/colors';

interface PropertyListingProps {
    properties: Property[];
    isLoading: boolean;
    error: string | null;
    toggleFavorite: (id: number) => void;
}

const PropertyListing: FC<PropertyListingProps> = ({ properties, isLoading, error, toggleFavorite }) => {

    const renderPropertyCard: ListRenderItem<Property> = ({ item }) => {
        return (
            <PropertyCard
                {...item}
                isFavorite={item.isFavorite}
                onFavoritePress={toggleFavorite}
            />
        );
    };

    if (isLoading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={colors.accent} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.centerContainer}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={properties}
            renderItem={renderPropertyCard}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.contentContainer}
            style={styles.container}
            showsVerticalScrollIndicator={false}
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundSecondary,
    },
    contentContainer: {
        paddingVertical: 8,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.backgroundSecondary,
    },
    errorText: {
        fontSize: 16,
        color: colors.error,
        textAlign: 'center',
    },
});

export default PropertyListing;