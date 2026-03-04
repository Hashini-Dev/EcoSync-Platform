import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { API_BASE_URL } from '../constants/config';

interface Donation {
    id: number;
    itemName: string;
    quantity: number;
    status: string;
    expiryTime: string;
}

export default function VolunteerScreen() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/donations`)
            .then(res => {
                console.log("VolunteerScreen - Response status:", res.status);
                return res.json();
            })
            .then(data => {
                console.log("VolunteerScreen - Raw data length:", Array.isArray(data) ? data.length : "not an array");
                console.log("VolunteerScreen - Raw data:", JSON.stringify(data, null, 2));
                // Filter for AVAILABLE donations (case-insensitive)
                const available = data.filter((d: Donation) =>
                    d.status && d.status.toString().toUpperCase() === 'AVAILABLE'
                );
                console.log("VolunteerScreen - Filtered 'AVAILABLE' count:", available.length);
                setDonations(available);
                setLoading(false);
            })
            .catch(err => {
                console.error("VolunteerScreen - Failed to fetch donations:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <View style={[styles.container, styles.centered]}>
                <ActivityIndicator size="large" color="#10b981" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Available Donations</Text>

            <FlatList
                data={donations}
                keyExtractor={item => item.id.toString()}
                ListEmptyComponent={<Text style={styles.emptyText}>No available donations at the moment.</Text>}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View>
                            <Text style={styles.itemTitle}>{item.itemName}</Text>
                            <Text style={styles.quantity}>{item.quantity} units available</Text>
                            <Text style={styles.expiry}>Expires: {new Date(item.expiryTime).toLocaleString()}</Text>
                        </View>
                        <TouchableOpacity style={styles.routeBtn}>
                            <Text style={styles.btnText}>Claim</Text>
                        </TouchableOpacity>
                    </View>
                )}
            />

            <View style={styles.mapPlaceholder}>
                <Text style={styles.placeholderText}>GPS Routing Engine Integration</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
        padding: 20,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#10b981',
        marginBottom: 20,
        marginTop: 40,
    },
    card: {
        backgroundColor: 'rgba(30, 41, 59, 0.7)',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    itemTitle: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    quantity: {
        color: '#94a3b8',
        fontSize: 14,
        marginTop: 4,
    },
    expiry: {
        color: '#64748b',
        fontSize: 12,
        fontStyle: 'italic',
        marginTop: 2,
    },
    emptyText: {
        color: '#94a3b8',
        textAlign: 'center',
        marginTop: 50,
        fontSize: 16,
    },
    routeBtn: {
        backgroundColor: '#065f46',
        paddingVertical: 8,
        paddingHorizontal: 15,
        borderRadius: 6,
    },
    btnText: {
        color: '#fff',
        fontWeight: '600',
    },
    mapPlaceholder: {
        height: 200,
        backgroundColor: '#1e293b',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
    },
    placeholderText: {
        color: '#64748b',
        fontStyle: 'italic',
    },
});
