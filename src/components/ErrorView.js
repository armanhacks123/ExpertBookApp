import React from 'react';
import { View, Text } from 'react-native';

export default function ErrorView({ message }) {
    return (
        <View style={{ marginTop: 20 }}>
            <Text style={{ color: 'red', textAlign: 'center' }}>
                {message}
            </Text>
        </View>
    );
}