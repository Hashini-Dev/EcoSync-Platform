import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { API_BASE_URL } from '../constants/config';

export default function DonorScreen() {
    const [itemName, setItemName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [expiry, setExpiry] = useState('');

    const handlePost = async () => {
        if (!itemName || !quantity || !expiry) {
            alert("Please fill all fields");
            return;
        }

        try {
            // Calculate expiry time (current time + X hours)
            const expiryTime = new Date();
            expiryTime.setHours(expiryTime.getHours() + parseInt(expiry));

            const response = await fetch(`${API_BASE_URL}/donations`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    itemName: itemName,
                    quantity: parseFloat(quantity),
                    expiryTime: expiryTime.toISOString(),
                    status: 'AVAILABLE'
                }),
            });

            if (response.ok) {
                alert(`Donation Posted: ${itemName}`);
                setItemName('');
                setQuantity('');
                setExpiry('');
            } else {
                alert("Failed to post donation server error");
            }
        } catch (error) {
            console.error(error);
            alert("Failed to connect to server. Ensure backend is running.");
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.header}>Post a Donation</Text>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Item Name</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., surplus rice, medicine"
                    value={itemName}
                    onChangeText={setItemName}
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., 10kg, 50 units"
                    keyboardType="numeric"
                    value={quantity}
                    onChangeText={setQuantity}
                />
            </View>

            <View style={styles.formGroup}>
                <Text style={styles.label}>Expiry (hours from now)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="e.g., 4"
                    keyboardType="numeric"
                    value={expiry}
                    onChangeText={setExpiry}
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={handlePost}>
                <Text style={styles.buttonText}>Publish Donation</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f172a',
        padding: 20,
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#10b981',
        marginBottom: 30,
        marginTop: 40,
    },
    formGroup: {
        marginBottom: 20,
    },
    label: {
        color: '#94a3b8',
        marginBottom: 8,
        fontSize: 16,
    },
    input: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 8,
        padding: 12,
        color: '#fff',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#065f46',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 20,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
});
