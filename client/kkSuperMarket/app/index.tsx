// App.tsx
// import "expo-router/entry";

import * as AuthSession from 'expo-auth-session';
import * as Font from 'expo-font';
import { Redirect, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import * as WebBrowser from 'expo-web-browser';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
// import * as Google from 'expo-auth-session/providers/google';
import { useAuth } from '@/context/auth';
// import { Button } from '@react-navigation/elements';
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
// import { HomeStackParamList } from '@/app/navigation/types';
// import { useNavigation } from '@react-navigation/native';

// type WelcomeScreenNavigationProp = NativeStackNavigationProp<
//   HomeStackParamList,
//   'WelcomeScreen'
// >;

const WEB_CLIENT_ID = '44421611377-kkg4a9brpa5iuh6k640dqobjvbc37qrt.apps.googleusercontent.com';
const ANDROID_CLIENT_ID = '44421611377-hipecsd7msuecb7skv6vlcpgatnnd34b.apps.googleusercontent.com';
WebBrowser.maybeCompleteAuthSession();

const WelcomeScreen = () => {
    const { user, isLoading, signIn } = useAuth();
    const [fontsLoaded, setFontsLoaded] = useState(false);
    const kkScaleAnim = useRef(new Animated.Value(35)).current;
    const superMarketOpacAnim = useRef(new Animated.Value(0)).current;
    const rectOpac = useRef(new Animated.Value(0)).current;
    const router = useRouter();
    const translateY = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);
    const [userInfo, setUserInfo] = useState(null);
    const [isReady, setIsReady] = useState(false);

    const [request, response, promptAsync] = AuthSession.useAuthRequest({
        // webClientId: WEB_CLIENT_ID,
        clientId: WEB_CLIENT_ID,
        scopes: ['profile', 'email'],
        redirectUri: "com.kksupermarket.kkSuperMarket",
        responseType: "code",

        // redirectUri: AuthSession.makeRedirectUri({ preferLocalhost: true, }),
    }, {});

    useEffect(() => {
        if (response?.type === 'success' && response.authentication) {
            const { authentication } = response;
            // Fetch user info using the access token
            fetchUserInfo(authentication.accessToken);
        }
    }, [response]);

    const fetchUserInfo = async (token: string) => {
        try {
            const response = await fetch('https://www.googleapis.com/userinfo/v2/me', {
                headers: { Authorization: `Bearer ${token}` },
            });
            const user = await response.json();
            setUserInfo(user);
        } catch (error) {
            console.error('Failed to fetch user info:', error);
        }
    };

    const handleSignInPress = () => {
        promptAsync();
    };

    // const checkToken = async () => {
    //     const token = await SecureStore.getItemAsync('authToken');
    //     setIsLoggedIn(!!token);
    // };

    useEffect(() => {
        Font.loadAsync({
            'Asap-Bold': require('../assets/fonts/Asap-Bold.ttf'),
            'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
            'Asap-SemiBold': require('../assets/fonts/Asap-SemiBold.ttf'),
        }).then(() => {
            setFontsLoaded(true);
        });
    }, []);

    useEffect(() => {
        const runAnimations = async () => {
            // Run intro animations
            await new Promise(resolve => {
                Animated.sequence([
                    Animated.timing(kkScaleAnim, {
                        toValue: 2,
                        duration: 2000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(superMarketOpacAnim, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                    Animated.timing(rectOpac, {
                        toValue: 1,
                        duration: 1000,
                        useNativeDriver: true,
                    }),
                ]).start(() => resolve(true));
            });

            // Check login status directly
            const token = await SecureStore.getItemAsync('authToken');
            const loggedIn = !!token;
            setIsLoggedIn(loggedIn);

            // If not logged in, run extra animations
            if (!loggedIn) {
                Animated.sequence([
                    Animated.timing(translateY, { toValue: -100, duration: 1000, useNativeDriver: true }),
                    Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
                ]).start(() => {
                    setIsReady(true); // Set ready after all animations
                });
            } else {
                setIsReady(true); // Set ready immediately if no extra animations
            }

            // router.replace("/tabs/main_screen");
            // return <Redirect href="/tabs/main_screen" />;
        };

        runAnimations();
    }, []);

    if (isReady) {
        // You can use a redirect based on login status if you have an auth screen
        // For this flow, we go straight to the tabs
        return <Redirect href="/(tabs)/main_screen" />;
    }

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.container, { transform: [{ translateY }] }]}>
                <Animated.View
                    style={{
                        transform: [
                            { perspective: 600 }, // enable 3D perspective for smooth zooming effect
                            { scale: kkScaleAnim },
                        ], position: 'absolute'
                    }}>
                    <Svg width="200" height={200 * 1.28} viewBox="0 0 100 100" preserveAspectRatio="none">
                        <SvgText
                            x="50%"
                            y="52%"
                            fontSize="42"
                            fontFamily="Asap-Bold"
                            textAnchor="middle"
                            fill="#A348A5"
                            alignmentBaseline="middle"
                        >
                            KK
                        </SvgText>
                    </Svg>
                </Animated.View>
                <Animated.View
                    style={{
                        transform: "scaleX(1.09)",
                        position: 'absolute',
                        opacity: superMarketOpacAnim
                    }}>
                    <Svg width="200" height="200" viewBox='0 0 60 200'>
                        <SvgText
                            x="20%"
                            y="90%"
                            dy="4"
                            dx="-6"
                            fontSize="25"
                            fontFamily="Asap-SemiBold"
                            textAnchor='middle'
                            fill="#1B97D7"
                            alignmentBaseline='middle'
                        >
                            SUPERMARKET
                        </SvgText>
                    </Svg>
                </Animated.View>
                <Animated.View style={{ position: 'absolute', opacity: rectOpac }}>
                    <Svg width="280" height="200" viewBox="0 0 100 100">
                        <Rect
                            x="2"            // position from left
                            y="4.1"           // position from top
                            width="99"       // rectangle width
                            height="95"      // rectangle height
                            rx="4"           // horizontal corner radius
                            ry="4"           // vertical corner radius
                            fill="none"      // or a color, e.g., "#fff"
                            stroke="#7C7C7E" // border color
                            strokeWidth="2.5"
                        />
                    </Svg>
                </Animated.View>
            </Animated.View>

            {isLoggedIn === false && (
                <View style={styles.buttonContainer}>
                    <Animated.View style={{ opacity: fadeAnim }}>
                        <TouchableOpacity
                            style={[styles.button, styles.signInButton]}
                            onPress={signIn}
                        >
                            <Text style={styles.buttonText}>Sign In</Text>
                        </TouchableOpacity>

                        {/* <TouchableOpacity
                        style={[styles.button, styles.signUpButton]}
                        >
                            <Text style={styles.buttonText}>Sign Up</Text>
                        </TouchableOpacity> */}
                    </Animated.View>
                </View>
            )}
        </View>
    );
}

export default WelcomeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 150,
        width: '80%',
        justifyContent: 'center',
        gap: 25,
    },
    button: {
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    signInButton: {
        backgroundColor: "blue",
        height: 50,
    },
    signUpButton: {
        backgroundColor: "red",
        height: 50,
    },
    buttonText: {
        color: '#fff',
        fontSize: 26,
        fontWeight: '600',
    },
})