import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        width: '48%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    badgesContainer: {
        position: 'absolute',
        top: 8,
        left: 8,
        zIndex: 1,
        alignItems: 'flex-start',
    },
    discountBadge: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginBottom: 4,
    },
    discountText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
    },
    image: {
        width: '100%',
        height: 100,
        marginBottom: 8,
    },
    content: {
        flex: 1,
    },
    name: {
        fontSize: 13,
        fontWeight: '500',
        color: '#333',
        marginBottom: 4,
        lineHeight: 18,
    },
    unit: {
        fontSize: 12,
        color: '#999',
        marginBottom: 4,
    },
    description: {
        fontSize: 11,
        color: '#666',
        marginBottom: 8,
        fontStyle: 'italic',
    },
    calloutBadge: {
        backgroundColor: '#4CAF50',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginBottom: 4,
    },
    calloutText: {
        color: '#fff',
        fontSize: 9,
        fontWeight: '700',
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    price: {
        fontSize: 14,
        fontWeight: '700',
        color: '#333',
    },
    originalPrice: {
        fontSize: 12,
        color: '#999',
        textDecorationLine: 'line-through',
        marginLeft: 4,
    },
    addButton: {
        backgroundColor: '#fff',
        borderWidth: 1,
        borderColor: '#1B4B33',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    addButtonText: {
        color: '#1B4B33',
        fontSize: 12,
        fontWeight: '700',
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5E9',
        borderRadius: 6,
        overflow: 'hidden',
    },
    quantityButton: {
        padding: 8,
    },
    quantityText: {
        paddingHorizontal: 12,
        fontSize: 14,
        fontWeight: '600',
        color: '#1B4B33',
    },
});
