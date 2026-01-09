import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        left: 16,
        right: 16,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#EBE0D0',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 5,
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    imageContainer: {
        marginRight: 12,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#F3F4F6',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '700',
        color: '#fff',
    },
    textContainer: {
        flexDirection: 'column',
    },
    itemsText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 2,
    },
    savingsText: {
        fontSize: 11,
        color: '#6B7280',
    },
    totalSimpleText: {
        fontSize: 12,
        color: '#666',
    },
    viewCartButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#1B4B33',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
    },
    viewCartText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginRight: 4,
    },
});
