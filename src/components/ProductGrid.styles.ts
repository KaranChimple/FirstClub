import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        padding: 12,
        paddingBottom: 100,
    },
    row: {
        justifyContent: 'space-between',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        color: '#999',
    },
});
