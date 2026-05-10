import React, { useEffect, useState } from 'react';

import {
    View,
    Text,
    ScrollView,
} from 'react-native';

import api from '../services/api';
import socket from '../services/socket';
import SlotItem from '../components/SlotItem';
import Loader from '../components/Loader';

export default function ExpertDetailScreen({
    route,
    navigation,
}) {

    const { expertId } = route.params;
    const [expert, setExpert] = useState(null);
    const [bookedSlots, setBookedSlots] =
        useState([]);
    const [loading, setLoading] =
        useState(false);

    const fetchExpert = async () => {

        try {

            setLoading(true);
            const response = await api.get(
                `/experts/${expertId}`,
            );
            setExpert(response.data);
            setLoading(false);
        } catch (err) {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchExpert();
        socket.on('slotBooked', data => {
            if (data.expertId === expertId) {
                setBookedSlots(prev => [
                    ...prev,
                    `${data.date}-${data.time}`,
                ]);
            }
        });

        return () => {
            socket.off('slotBooked');
        };

    }, []);

    if (loading) {
        return <Loader />;
    }
    if (!expert) {
        return null;
    }
    return (
        <ScrollView
            style={{ flex: 1, padding: 15 }}
        >
            <Text
                style={{
                    fontSize: 24,
                    fontWeight: 'bold',
                }}
            >
                {expert.name}
            </Text>

            <Text>{expert.category}</Text>
            <Text>{expert.bio}</Text>
            <Text>
                {expert.experience} Years Experience
            </Text>
            <Text>⭐ {expert.rating}</Text>
            {expert.slots.map(
                (slotGroup, index) => (
                    <View
                        key={index}
                        style={{ marginTop: 20 }}
                    >
                        <Text
                            style={{
                                fontSize: 18,
                                fontWeight: 'bold',
                            }}
                        >
                            {slotGroup.date}
                        </Text>
                        {slotGroup.times.map(
                            (time, i) => {
                                const disabled =
                                    bookedSlots.includes(
                                        `${slotGroup.date}-${time}`,
                                    );
                                return (
                                    <SlotItem
                                        key={i}
                                        slot={time}
                                        disabled={disabled}
                                        onPress={() =>
                                            navigation.navigate(
                                                'BookingScreen',
                                                {
                                                    expert,
                                                    date: slotGroup.date,
                                                    time,
                                                },
                                            )
                                        }
                                    />
                                );
                            },
                        )}
                    </View>
                ),
            )}
        </ScrollView>
    );
}