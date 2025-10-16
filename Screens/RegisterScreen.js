import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { styles, PALETTE } from './Styles.js';

const logoImage = require('../assets/breathe.png');

const RegisterScreen = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.logoContainer}>
                <Image source={logoImage} style={styles.logo} />
            </View>

            <View style={styles.tabContainer}>
                <TouchableOpacity style={styles.tabBase} onPress={() => navigation.navigate('Login')}>
                    <Text style={styles.tabInactiveText}>Iniciar sesión</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                     style={[styles.tabBase, styles.tabActive]}>
                    <Text style={styles.tabActiveText}>Registrarse</Text>
                </TouchableOpacity>
            </View>

            <TextInput style={styles.input} placeholder="Nombre" />
            <TextInput style={styles.input} placeholder="Correo electrónico" keyboardType="email-address" />
            <TextInput style={styles.input} placeholder="Contraseña" secureTextEntry={true} />
            <TextInput style={styles.input} placeholder="Confirmar contraseña" secureTextEntry={true} />

            <TouchableOpacity
                style={[styles.buttonBase, styles.buttonPrimary]}
                onPress={() => console.log('Registrando...')}
            >
                <Text style={styles.buttonText}>Registrar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
                <Text style={styles.linkText}>¿Ha olvidado su contraseña?</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default RegisterScreen;