import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF9F0',
        paddingVertical: 12,
    },
    scrollContent: {
        paddingHorizontal: 12,
    },
    pill: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#EBE0D0',
    },
    activePill: {
        backgroundColor: '#1B4B33',
        borderColor: '#1B4B33',
    },
    pillText: {
        fontSize: 13,
        color: '#666',
        fontWeight: '500',
    },
    activePillText: {
        color: '#FFFFFF',
    },
});
