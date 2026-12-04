import { View, Text, TextInput, Button, Alert } from 'react-native'
import { router } from 'expo-router'
import { useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'


const SignInScreen = ()=>{

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

  

    const handleSignIn = async()=>{

        if(!email || !password){
            Alert.alert("error","Both fields are required");
            return;
        }

        let userEmail: string | null;
        let userPassword: string | null;

        try {
            userEmail = await AsyncStorage.getItem('email');
            userPassword = await AsyncStorage.getItem('password');
        } catch {
            Alert.alert("Error", "Unable to sign in. Please try again.");
            return;
        }

    if(userEmail !== email){
        Alert.alert("Error","Email not Matched");
        return;
    }

    if(userPassword !== password){
        Alert.alert("Error","Password didnt match");
        return;
    }

        router.replace("/home");


    }

    return(
        <>
        <View style={{flex:1,justifyContent:"center",alignItems:"center"}}>
            <Text>Sign In</Text>
             <TextInput placeholder='Enter Your Email' value={email} onChangeText={setEmail}  />
             <TextInput placeholder='Enter Your Password' value={password} onChangeText={setPassword}  />
            <Button title='Sign In' onPress={handleSignIn}/>
            <Button title="Create an account" onPress={() => router.replace("/signUp")} />
        </View>
        
        </>
    )
}

export default SignInScreen