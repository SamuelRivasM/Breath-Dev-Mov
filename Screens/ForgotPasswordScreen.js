import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { styles, PALETTE } from './Styles.js';

const logoImage = require('../assets/breathe.png');

const ForgotPasswordScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.logoContainer}>
                <Image source={logoImage} style={styles.logo} />
            </View>

            <View style={[styles.buttonBase, styles.buttonSecondary]}>
                 <Text style={[styles.buttonText, { color: 'white' }]}>
                    Recupera tu contraseña
                 </Text>
            </View>

            <TextInput style={styles.input} placeholder="Correo electrónico" keyboardType="email-address" value={email} onChangeText={setEmail} />

            <TouchableOpacity
                style={[styles.buttonBase, styles.buttonPrimary]}
                onPress={() => console.log('Enviando correo a ' + email)}
            >
                <Text style={styles.buttonText}>Enviar</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text style={styles.linkText}>¿Ya tiene cuenta?</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text style={[styles.linkText, { marginTop: 15 }]}>¿Aún no tiene cuenta?</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default ForgotPasswordScreen;