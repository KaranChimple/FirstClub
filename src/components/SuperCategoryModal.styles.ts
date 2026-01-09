import { StyleSheet, Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRID_PADDING = 32;
const ITEM_MARGIN = 12;
const ITEM_SIZE = (SCREEN_WIDTH - GRID_PADDING - (ITEM_MARGIN * 6)) / 3;

export const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    container: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        maxHeight: '80%',
        paddingBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: '500',
        color: '#333',
        fontFamily: 'System', // Using system font but making it larger
    },
    closeButton: {
        padding: 4,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 16,
        justifyContent: 'flex-start',
    },
    item: {
        width: ITEM_SIZE,
        alignItems: 'center',
        marginBottom: 24,
        marginHorizontal: ITEM_MARGIN,
    },
    imageWrapper: {
        position: 'relative',
        width: ITEM_SIZE,
        height: ITEM_SIZE,
    },
    imageContainer: {
        width: ITEM_SIZE,
        height: ITEM_SIZE,
        borderRadius: ITEM_SIZE / 2,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    selectedImageContainer: {
        borderColor: '#1B4B33',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    checkmark: {
        position: 'absolute',
        top: 2,
        right: 2,
        backgroundColor: '#1B4B33',
        width: 22,
        height: 22,
        borderRadius: 11,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2,
    },
    itemText: {
        fontSize: 13,
        color: '#333',
        textAlign: 'center',
        marginTop: 8,
        fontWeight: '400',
    },
    selectedText: {
        color: '#1B4B33',
        fontWeight: '600',
    },
});
