import React from 'react';
import { View, Text, ImageBackground, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const App = () => {
    return (
        <ScrollView style={styles.container}>
            {/* صورة الخلفية */}
            <ImageBackground
                source={require('./assets/header.jpg')}  // ← غيري هذا المسار حسب اسم ملفك
                style={styles.headerImage}
            >
                <View style={styles.topBar}>
                    {/* ← هنا مكان السهم */}
                    <Text style={styles.iconPlaceholder}>{'<'}</Text>

                    {/* ← الطقس */}
                    <View style={styles.weatherBox}>
                        <Text style={styles.iconPlaceholder}>☀️</Text>
                        <Text style={styles.weatherText}>24°C</Text>
                    </View>
                </View>

                <View style={styles.headerTextContainer}>
                    <View style={styles.rating}>
                        {/* ← نجمة التقييم */}
                        <Text style={styles.iconPlaceholder}>⭐</Text>
                        <Text style={styles.ratingText}>5.0</Text>
                    </View>
                    <Text style={styles.title}>Labuan Bajo</Text>
                </View>
            </ImageBackground>

            {/* وصف */}
            <View style={styles.content}>
                <Text style={styles.subtitle}>🇮🇩 Indonesia</Text>
                <Text style={styles.sectionTitle}>Discover the Beauty of Labuan Bajo</Text>
                <Text style={styles.description}>
                    From crystal-clear waters to breathtaking sunsets, Labuan Bajo is a hidden paradise waiting to be explored.
                </Text>

                <TouchableOpacity style={styles.viewAllBtn}>
                    <Text style={styles.viewAllText}>View All</Text>
                </TouchableOpacity>

                {/* Recommendation Section */}
                <Text style={styles.sectionTitle}>Recommendation in Bajo</Text>
                <View style={styles.card}>
                    <ImageBackground
                        source={require('./assets/card.jpg')}  // ← غيري هذا كمان حسب اسم الصورة
                        style={styles.cardImage}
                        imageStyle={{ borderRadius: 15 }}
                    >
                        <View style={styles.cardOverlay}>
                            <Text style={styles.cardText}>Phinisi Luxury Private Trip</Text>
                        </View>
                    </ImageBackground>
                </View>
            </View>

            {/* الشريط السفلي */}
            <View style={styles.footer}>
                <View>
                    <Text style={styles.totalLabel}>Total Amount</Text>
                    <Text style={styles.totalAmount}>$10.000</Text>
                </View>
                <TouchableOpacity style={styles.bookBtn}>
                    <Text style={styles.bookText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    headerImage: { height: 350, justifyContent: 'space-between' },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        marginTop: 30,
    },
    iconPlaceholder: {
        color: 'white',
        fontSize: 20,
    },
    weatherBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(0,0,0,0.3)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        alignItems: 'center',
    },
    weatherText: { color: 'white', marginLeft: 5 },
    headerTextContainer: { padding: 20 },
    rating: { flexDirection: 'row', alignItems: 'center' },
    ratingText: { color: 'white', marginLeft: 5, fontWeight: 'bold' },
    title: { color: 'white', fontSize: 28, fontWeight: 'bold', marginTop: 5 },
    content: { padding: 20 },
    subtitle: { fontSize: 16 },
    sectionTitle: { fontSize: 20, fontWeight: 'bold', marginVertical: 5 },
    description: { color: '#555', marginVertical: 10 },
    viewAllBtn: {
        alignSelf: 'flex-start',
        backgroundColor: '#eee',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 10,
        marginBottom: 15,
    },
    viewAllText: { color: '#333', fontWeight: 'bold' },
    card: { marginTop: 10 },
    cardImage: { height: 150, justifyContent: 'flex-end' },
    cardOverlay: {
        backgroundColor: 'rgba(0,0,0,0.4)',
        padding: 10,
        borderBottomLeftRadius: 15,
        borderBottomRightRadius: 15,
    },
    cardText: { color: 'white', fontWeight: 'bold' },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#eee',
        alignItems: 'center',
    },
    totalLabel: { color: '#777' },
    totalAmount: { fontSize: 18, fontWeight: 'bold' },
    bookBtn: {
        backgroundColor: 'orange',
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 30,
    },
    bookText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});

export default App;
