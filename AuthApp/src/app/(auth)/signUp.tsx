import { useState } from 'react'
import { View, Text, TextInput, Button, Alert } from 'react-native'
import { router } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

const signUpScreen = () => {
  

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handleSignUp = async () => {

        if (!name || !email || !password || !confirmPassword) {
            Alert.alert("Error", "All fields are required");
            return;
        }

        if(password !== confirmPassword){
            Alert.alert("Error","Both password should be same");
            return;
        }

        try {
            await AsyncStorage.setItem("email", email);
            await AsyncStorage.setItem("password", password);
        } catch {
            Alert.alert("Error", "Unable to create account. Please try again.");
            return;
        }

        router.replace("/signIn");
    }

    return (
        <>

        
                <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
                <Text>Sign Up Page</Text>
                <TextInput placeholder='Enter Name' value={name} onChangeText={setName} />
                <TextInput placeholder='Enter your Email' value={email} onChangeText={setEmail} />
                <TextInput placeholder='Enter your Password' value={password} onChangeText={setPassword} />
                <TextInput placeholder='Enter your Confirm password' value={confirmPassword} onChangeText={setConfirmPassword} />

                <Button title='Sign Up' onPress={handleSignUp} />
                <Button title="Already have an account? Sign In" onPress={() => router.replace("/signIn")} />

            </View>
       

        </>
    )
}

export default signUpScreen