import { router } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { View, Text, Button, Alert } from "react-native"
import * as LocalAuthentication from 'expo-local-authentication'
import { useEffect, useState } from 'react'

const HomeScreen = () => {

    const [seeInformation, setSeeInformation] = useState(false);
    const [userDetails, setUserDetails] = useState(null);
    const [securityLevel, setSecurityLevel] = useState('');
    const [authType, setAuthType] = useState('');

    handleConfendentialInformation = async () => {

        if (seeInformation) {
            setSeeInformation(false);
            return;
        }



        try {

            const hasHardWare = await LocalAuthentication.hasHardwareAsync();

            if (!hasHardWare) {
                Alert.alert('Unavailable', 'Biometric hardware is not supported on this device.');
                return;
            }

            const isEnrolled = await LocalAuthentication.isEnrolledAsync();

            if (!isEnrolled) {
                Alert.alert('Not Enrolled', 'Please enroll a fingerprint or face lock in device settings.');
                return;
            }

            const supportedTypes = await LocalAuthentication.supportedAuthenticationTypesAsync();


            if (supportedTypes.length > 0) {
                const typeNames = supportedTypes.map((type) => {
                    if (type === LocalAuthentication.AuthenticationType.FINGERPRINT) {
                        return 'Fingerprint';
                    } else if (type === LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION) {
                        return 'Face Recognition';
                    } else if (type === LocalAuthentication.AuthenticationType.IRIS) {
                        return 'Iris';
                    } else {
                        return 'Biometric';
                    }
                });

                setAuthType(typeNames.join(', '));
            } else {
                setAuthType('Device Passcode');
            }
        }
        catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        const getUserDetails = async () => {
            try {
                const userData = await AsyncStorage.multiGet(['name', 'email']);
                const objData = Object.fromEntries(userData);

                if (objData.name || objData.email) {
                    setUserDetails(objData);
                } else {
                    Alert.alert('Error', 'Unable to fetch user details.');
                }
            }
            catch (err) {
                console.log(err);
            }
        }
        getUserDetails();
    }, [])

    const handleLogOut = () => {
        router.replace("/signIn");
    }

    return (
        <>
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }} >
                <Text>
                    HOME SCREEN
                </Text>

                <Button title="LogOut" onPress={handleLogOut} />
            </View>
        </>
    )
}

export default HomeScreen;