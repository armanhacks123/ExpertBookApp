import React from 'react';

import {
    TouchableOpacity,
    View,
    Text,
} from 'react-native';

import colors from '../theme/colors';

export default function ExpertCard({
    item,
    onPress,
}) {

    return (
        <TouchableOpacity
            onPress={onPress}
            style={{
                backgroundColor:
                    colors.card,

                borderRadius: 18,

                padding: 18,

                marginVertical: 10,

                elevation: 5,
            }}
        >

            <View
                style={{
                    flexDirection: 'row',
                    justifyContent:
                        'space-between',
                }}
            >

                <Text
                    style={{
                        fontSize: 20,
                        fontWeight: 'bold',
                        color:
                            colors.text,
                    }}
                >
                    {item.name}
                </Text>

                <View
                    style={{
                        backgroundColor:
                            '#dbeafe',

                        paddingHorizontal: 10,

                        paddingVertical: 5,

                        borderRadius: 20,
                    }}
                >
                    <Text>
                        ⭐ {item.rating}
                    </Text>
                </View>
            </View>

            <Text
                style={{
                    marginTop: 10,
                    color:
                        colors.subText,
                }}
            >
                {item.category}
            </Text>

            <Text
                style={{
                    marginTop: 5,
                    color:
                        colors.subText,
                }}
            >
                {item.experience} Years Experience
            </Text>
        </TouchableOpacity>
    );
}