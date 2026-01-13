import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    scrollContent: {
        padding: 16,
        paddingBottom: 32,
    },
    header: {
        paddingVertical: 20,
        paddingHorizontal: 16,
        backgroundColor: '#ffffff',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#1a1a1a',
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#666666',
        marginTop: 4,
    },
    sectionContainer: {
        marginTop: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#1a1a1a',
        marginBottom: 12,
    },
    bannerGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    bannerButton: {
        width: '47%',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 100,
    },
    bannerButtonPressed: {
        backgroundColor: '#f0f0f0',
        transform: [{ scale: 0.98 }],
    },
    categoryImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginBottom: 8,
    },
    bannerText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333333',
        textAlign: 'center',
    },
    superCategoryBanner: {
        borderLeftWidth: 4,
        borderLeftColor: '#4CAF50',
    },
    categoryBanner: {
        borderLeftWidth: 4,
        borderLeftColor: '#2196F3',
    },
});
