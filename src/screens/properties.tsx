import { FC, useEffect, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PropertyListing } from '../components';
import { usePropertiesStore } from '../store';
import { colors } from '../constants/colors';

const PropertiesScreen: FC = () => {
    const { top, bottom } = useSafeAreaInsets();
    const { fetchProperties, properties, isLoading, error, toggleFavorite } = usePropertiesStore();

    useEffect(() => {
        fetchProperties();
    }, [fetchProperties]);

    const insetPaddingStyles = useMemo(() => ({
        paddingTop: top,
        paddingBottom: bottom,
    }), [top, bottom])

    return (
        <View
            style={[
                styles.container,
                insetPaddingStyles,
            ]}
        >
            <PropertyListing properties={properties} isLoading={isLoading} error={error} toggleFavorite={toggleFavorite} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.backgroundSecondary,
        paddingHorizontal: 16,
    },
});

export default PropertiesScreen;