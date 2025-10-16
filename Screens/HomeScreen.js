// screens/HomeScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { styles, PALETTE } from './Styles.js'; 

const logoImage = require('../assets/breathe.png');

const HomeScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.logoContainer}>
                <Image source={logoImage} style={styles.logo} />
            </View>

            <Text style={styles.subtitleText}>
                Meditación y mindfulness
            </Text>

            <TouchableOpacity
                style={[styles.buttonBase, styles.buttonPrimary]}
                onPress={() => navigation.navigate('Login')} 
            >
                <Text style={styles.buttonText}>Comenzar</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};
HomeScreen.propTypes = {};

export default HomeScreen;