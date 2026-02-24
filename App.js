import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button, Image, Linking } from 'react-native';
import { useFonts, Poppins_400Regular, Poppins_700Bold } from '@expo-google-fonts/poppins';
import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';

export default function App() {

    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");

    const validCredentials = {
        email: "anabeatriz@gmail.com",
        pass: "123456"
    };

    function receive() {
        if (email === validCredentials.email && pass === validCredentials.pass) {
            alert("login válido")
        } else {
            alert("login inválido")
        }
    }

    const [fontsLoaded] = useFonts({
        Poppins_400Regular,
        Poppins_700Bold,
    });
    if (!fontsLoaded) {
        return null;
    }
    return (
        <View style={styles.container}>
            <Image
                source={require('./assets/newnative.png')}
                style={styles.image} />

            <Text style={styles.title} >Bem Vindo(a)!</Text>

            <Text style={styles.text}>Faça login para continuar</Text>

            <TextInput style={styles.input}
                textContentType='emailAddress'
                placeholder='Informe seu e-mail'
                onChangeText={setEmail}
            >
            </TextInput>
            <TextInput textContentType='password' style={styles.input2} secureTextEntry={true} placeholder='Informe sua senha' onChangeText={setPass}>
            </TextInput>
            {<TouchableOpacity style={styles.button} onPress={receive}>
                <Text style={{ color: "white", fontWeight: "bold" }}>Entrar</Text>
            </TouchableOpacity>/* <button style={styles.button}>Entrar</button> */}
            <StatusBar style="auto" />
            <Text
                style={styles.link}
                onPress={() => Linking.openURL('https://myaccount.google.com/intro/signinoptions/password?hl=pt-BR')}>
                Esqueci a senha
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1c1c1c',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: '25px',
        fontWeight: 'bold',
        color: 'white',
        fontFamily: 'Poppins_700Bold',
    },
    input: {
        backgroundColor: '#eee2e2',
        borderRadius: '5px',
        width: '80%',
        padding: '10px',
    },
    input2: {
        
        borderRadius: '5px',
        marginTop: '8px',
        width: '80%',
        backgroundColor: '#eee2e2',
        padding: '10px',
    },
    button: {
    marginTop: 10,
    width: '80%',
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#4db7d4',
    alignItems: 'center'
},
    text: {
        color: '#ffffff',
        marginBottom: '20px',
        fontFamily: 'Poppins_400Regular',
    },
    link: {
        fontSize: '12px',
        textDecorationLine: 'none',
        marginTop: '10px',
        color: 'white',
        fontFamily: 'Poppins_400Regular',
    },
    image: {
        width: 250,
        height: 250,
    }
});













