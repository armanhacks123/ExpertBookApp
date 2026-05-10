import React from 'react';

import {
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';

export default function SlotItem({
    slot,
    disabled,
    onPress,
}) {
    return (
        <TouchableOpacity
            style={[
                styles.slot,
                disabled && styles.disabled,
            ]}
            disabled={disabled}
            onPress={onPress}
        >
            <Text style={{ color: '#fff' }}>
                {slot}
            </Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    slot: {
        backgroundColor: 'green',
        padding: 10,
        borderRadius: 8,
        marginVertical: 5,
    },

    disabled: {
        backgroundColor: 'gray',
    },
});