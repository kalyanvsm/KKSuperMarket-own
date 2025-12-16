// export const WEB_CLIENT_ID = '44421611377-kkg4a9brpa5iuh6k640dqobjvbc37qrt.apps.googleusercontent.com';
// export const ANDROID_CLIENT_ID = '44421611377-hipecsd7msuecb7skv6vlcpgatnnd34b.apps.googleusercontent.com';

export const WEB_CLIENT_ID = process.env.WEB_CLIENT_ID!;
export const ANDROID_CLIENT_ID = process.env.ANDROID_CLIENT_ID!;

export const GOOGLE_REDIRECT_URI = `${process.env.EXPO_PUBLIC_BASE_URL}/api/auth/callback`;
export const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";

export const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;
export const APP_SCHEME = process.env.EXPO_PUBLIC_SCHEME;
