import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF9F0',
        borderBottomWidth: 1,
        borderBottomColor: '#EBE0D0',
    },
    scrollContent: {
        paddingHorizontal: 12,
    },
    tab: {
        paddingHorizontal: 16,
        paddingVertical: 12,
        marginRight: 8,
        position: 'relative',
    },
    activeTab: {
        // Active styling handled by indicator
    },
    tabText: {
        fontSize: 14,
        color: '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: '#1B4B33',
        fontWeight: '600',
    },
    activeIndicator: {
        position: 'absolute',
        bottom: 0,
        left: 16,
        right: 16,
        height: 3,
        backgroundColor: '#1B4B33',
        borderTopLeftRadius: 2,
        borderTopRightRadius: 2,
    },
});
