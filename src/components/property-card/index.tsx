import { FC } from 'react';
import { View, StyleSheet, Image, Text, TouchableOpacity } from 'react-native';

import { Property } from '../../types/property';
import { colors } from '../../constants/colors';

interface PropertyCardProps extends Property {
    onFavoritePress: (id: number) => void;
    isFavorite?: boolean;
}

const PropertyCard: FC<PropertyCardProps> = ({
    id,
    image,
    price,
    location,
    bedrooms,
    bathrooms,
    size,
    onFavoritePress,
    isFavorite = false,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: image }} style={styles.image} />
                <TouchableOpacity
                    style={styles.favoriteButton}
                    onPress={() => onFavoritePress?.(id)}
                    activeOpacity={0.7}
                >
                    <Text style={styles.favoriteIcon}>{isFavorite ? '❤️' : '🤍'}</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.contentContainer}>
                <Text style={styles.price}>{price}</Text>
                <Text style={styles.location}>{location}</Text>

                <View style={styles.detailsContainer}>
                    <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Bed</Text>
                        <Text style={styles.detailValue}>{bedrooms}</Text>
                    </View>
                    <View style={styles.detailSeparator} />
                    <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Bath</Text>
                        <Text style={styles.detailValue}>{bathrooms}</Text>
                    </View>
                    <View style={styles.detailSeparator} />
                    <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>Size</Text>
                        <Text style={styles.detailValue}>{size}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.background,
        borderRadius: 12,
        marginBottom: 16,
        overflow: 'hidden',
        shadowColor: colors.shadow,
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 12,
        elevation: 5,
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        height: 200,
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    favoriteButton: {
        position: 'absolute',
        top: 12,
        right: 12,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.shadowDark,
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6,
    },
    favoriteIcon: {
        fontSize: 20,
    },
    contentContainer: {
        padding: 16,
    },
    price: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 4,
    },
    location: {
        fontSize: 14,
        color: colors.textSecondary,
        marginBottom: 12,
    },
    detailsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: colors.borderLight,
    },
    detailItem: {
        flex: 1,
        alignItems: 'center',
    },
    detailLabel: {
        fontSize: 12,
        color: colors.textTertiary,
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    detailSeparator: {
        width: 1,
        height: 30,
        backgroundColor: colors.borderLight,
        marginHorizontal: 8,
    },
});

export default PropertyCard;