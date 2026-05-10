import React, {
    useEffect,
    useState,
} from 'react';

import {
    View,
    FlatList,
    TextInput,
    TouchableOpacity,
    Text,
} from 'react-native';

import api from '../services/api';

import ExpertCard from '../components/ExpertCard';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';

export default function ExpertListScreen({
    navigation,
}) {

    const [experts, setExperts] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState('');

    const [search, setSearch] =
        useState('');

    const [category, setCategory] =
        useState('');

    const [page, setPage] =
        useState(1);

    const fetchExperts =
        async () => {

            try {

                setLoading(true);

                setError('');

                const response =
                    await api.get(
                        `/experts?page=${page}&search=${search}&category=${category}`,
                    );

                setExperts(
                    response.data.experts,
                );

                setLoading(false);

            } catch (err) {

                setLoading(false);

                setError(
                    'Failed to load experts',
                );
            }
        };

    useEffect(() => {
        fetchExperts();
    }, [page]);

    return (
        <View
            style={{
                flex: 1,
                backgroundColor:
                    '#f5f7fb',
                padding: 15,
            }}
        >

            {/* SEARCH BOX */}
            <TextInput
                placeholder="Search Expert"
                value={search}
                onChangeText={setSearch}
                style={{
                    backgroundColor:
                        '#fff',

                    padding: 12,

                    borderRadius: 12,

                    marginBottom: 10,
                }}
            />

            <TextInput
                placeholder="Category"
                value={category}
                onChangeText={
                    setCategory
                }
                style={{
                    backgroundColor:
                        '#fff',

                    padding: 12,

                    borderRadius: 12,

                    marginBottom: 10,
                }}
            />

            {/* LOADER */}
            {loading && <Loader />}

            {/* ERROR */}
            {error ? (
                <ErrorView
                    message={error}
                />
            ) : null}

            {/* LIST (IMPORTANT FIX HERE) */}
            <FlatList
                data={experts}
                keyExtractor={item =>
                    item._id
                }
                renderItem={({ item }) => (
                    <ExpertCard
                        item={item}
                        onPress={() =>
                            navigation.navigate(
                                'ExpertDetailScreen',
                                {
                                    expertId:
                                        item._id,
                                },
                            )
                        }
                    />
                )}
                contentContainerStyle={{
                    paddingBottom: 100,
                }}
            />

            {/* FIXED BOTTOM BUTTONS WRAPPER */}
            <View
                style={{
                    position: 'absolute',
                    bottom: 15,
                    left: 15,
                    right: 15,
                    flexDirection:
                        'row',
                    justifyContent:
                        'space-between',
                }}
            >

                <TouchableOpacity
                    onPress={() =>
                        setPage(page + 1)
                    }
                    style={{
                        backgroundColor:
                            '#2563eb',

                        padding: 12,

                        borderRadius: 10,

                        flex: 1,

                        marginRight: 10,

                        alignItems:
                            'center',
                    }}
                >
                    <Text
                        style={{
                            color: '#fff',
                            fontWeight:
                                'bold',
                        }}
                    >
                        Next Page
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() =>
                        navigation.navigate(
                            'MyBookingsScreen',
                        )
                    }
                    style={{
                        backgroundColor:
                            '#16a34a',

                        padding: 12,

                        borderRadius: 10,

                        flex: 1,

                        alignItems:
                            'center',
                    }}
                >
                    <Text
                        style={{
                            color: '#fff',
                            fontWeight:
                                'bold',
                        }}
                    >
                        My Bookings
                    </Text>
                </TouchableOpacity>

            </View>

        </View>
    );
}