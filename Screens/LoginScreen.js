import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { styles, PALETTE } from './Styles.js';

const logoImage = require('../assets/breathe.png');

const LoginScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.logoContainer}>
                <Image source={logoImage} style={styles.logo} />
            </View>

            <View style={styles.tabContainer}>
                <TouchableOpacity style={[styles.tabBase, styles.tabActive]}>
                    <Text style={styles.tabActiveText}>Iniciar sesión</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.tabBase}
                    onPress={() => navigation.navigate('Register')}
                >
                    <Text style={styles.tabInactiveText}>Registrarse</Text>
                </TouchableOpacity>
            </View>

            <TextInput style={styles.input} placeholder="Usuario" />
            <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry={true} />

            <TouchableOpacity
                style={[styles.buttonBase, styles.buttonPrimary]}
                onPress={() => console.log('Ingresando...')}
            >
                <Text style={styles.buttonText}>Ingresar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={styles.linkText}>¿Ha olvidado su contraseña?</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default LoginScreen;