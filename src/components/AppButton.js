import React from 'react';

import {
    TouchableOpacity,
    Text,
} from 'react-native';

import colors from '../theme/colors';

export default function AppButton({
    title,
    onPress,
}) {

    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor:
                    colors.primary,

                padding: 15,

                borderRadius: 12,

                alignItems: 'center',

                marginVertical: 10,
            }}
        >

            <Text
                style={{
                    color: '#fff',
                    fontWeight: 'bold',
                    fontSize: 16,
                }}
            >
                {title}
            </Text>
        </TouchableOpacity>
    );
}