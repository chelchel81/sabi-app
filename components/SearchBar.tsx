import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import Layout from '../constants/layout';

interface SearchBarProps {
    value?: string;
    onChangeText?: (text: string) => void;
    onPress?: () => void;
    onFilter?: () => void;
    placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ 
    value, 
    onChangeText, 
    onPress, 
    onFilter,
    placeholder = "Search products, vendors..." 
}) => {
    return (
        <TouchableOpacity 
            activeOpacity={onPress ? 0.9 : 1} 
            onPress={onPress}
            style={styles.container}
        >
            <View style={styles.content}>
                <Ionicons name="search-outline" size={20} color={Colors.grey400} />
                <TextInput
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor={Colors.grey400}
                    editable={!onPress}
                    pointerEvents={onPress ? 'none' : 'auto'}
                />
                {value ? (
                    <TouchableOpacity onPress={() => onChangeText?.('')}>
                        <Ionicons name="close-circle" size={18} color={Colors.grey400} />
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity onPress={onFilter} disabled={!onFilter}>
                        <Ionicons name="options-outline" size={20} color={Colors.primary} />
                    </TouchableOpacity>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.grey100,
        borderRadius: Layout.radius.md,
        paddingHorizontal: 12,
        height: 48,
        gap: 8,
    },
    input: {
        flex: 1,
        fontSize: 15,
        color: Colors.textPrimary,
        height: '100%',
    },
});

export default SearchBar;
