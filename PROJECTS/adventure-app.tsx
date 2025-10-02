import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    ImageBackground,
    TouchableOpacity,
} from 'react-native';

function App() {
    return (
        <ImageBackground
            source={{ uri: 'https://picsum.photos/800/1600' }} 
            style={styles.background}
        >
            <View style={styles.overlay}>
                <Text style={styles.title}>Your Next Adventure{'\n'}Starts Here</Text>
                <Text style={styles.subtitle}>
                    Life’s too short to stay in one place. Find your next favorite city,
                    beach, or mountain and let’s get moving!
                </Text>
                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>Start Exploring</Text>
                </TouchableOpacity>
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
        justifyContent: 'flex-end',
    },
    overlay: {
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: '#ddd',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#00d1a0',
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 30,
        alignItems: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default App;
