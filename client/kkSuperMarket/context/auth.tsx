import { AuthError, AuthRequestConfig, DiscoveryDocument, makeRedirectUri, useAuthRequest } from "expo-auth-session";
import * as React from "react";
import * as WebBrowser from "expo-web-browser";
import { BASE_URL } from "@/constants";

WebBrowser.maybeCompleteAuthSession();

export type AuthUser = {
    id: string,
    email: string,
    name: string,
    picture?: string,
    given_name?: string,
    email_verified?: string,
    provider?: string,
    exp?: number,
    cookieExpiration?: number,
};

const AuthContext = React.createContext({
    user: null,
    signIn: () => { },
    signOut: () => { },
    fetchWithAuth: async (url: string, options?: RequestInit) => Promise.resolve(new Response()),
    isLoading: false,
    error: null as AuthError | null,
});

const config: AuthRequestConfig = {
    clientId: "google",
    scopes: ["openid", "profile", "email"],
    // redirectUri: makeRedirectUri({ scheme: "kksupermarket", preferLocalhost: true, }),
    // redirectUri: "kksupermarket://",
    redirectUri: "http://localhost:8081",
};

const discovery: DiscoveryDocument = {
    authorizationEndpoint: `${BASE_URL}/api/auth/authorize`,
    tokenEndpoint: `${BASE_URL}/api/auth/token`,
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    const [user, setUser] = React.useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<AuthUser | null>(null);

    const [request, response, promptAsync] = useAuthRequest(config, discovery);

    React.useEffect(() => {
        handleResponse();
    }, [response]);

    const handleResponse = async () => {
        if(response?.type === "success"){
            const { code } = response.params;
            console.log(code);
        }else if(response?.type === "error") {
            console.log("error");
        }
    };

    const signIn = async () => {
        try {
            if(!request) {
                console.log("No request");
                return;
            }

            await promptAsync();
        } catch (error) {
            console.log(error);
        }
    };

    const signOut = async () => {};

    const fetchWithAuth = async (url: string, options?: RequestInit) => {};
    return <AuthContext.Provider value={{
        user,
        signIn,
        signOut,
        fetchWithAuth,
        isLoading,
        error,
    }}>{children}</AuthContext.Provider>;
};


export const useAuth = () => {
    const context = React.useContext(AuthContext);
    if(!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};