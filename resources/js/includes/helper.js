export default {
    siteName: import.meta.env.VITE_APP_NAME,
    siteUrl: `${window.location.protocol}//${window.location.host}`,
    cdnUrl: import.meta.env.VITE_CDN_URL,
    unsplash: {
        appId: import.meta.env.VITE_UNSPLASH_APP_ID,
        access: import.meta.env.VITE_UNSPLASH_ACCESS_KEY,
        secret: import.meta.env.VITE_UNSPLASH_SECRET_KEY,
    },
    pexels: {
        key: import.meta.env.VITE_PEXELS_KEY,
    },
    giphy: {
        key: import.meta.env.VITE_GIPHY_KEY,
    },
    freesound: {
        key: import.meta.env.VITE_FREESOUND_KEY,
        clientId: import.meta.env.VITE_FREESOUND_CLIENT_ID
    },
    ablyKey: import.meta.env.VITE_ABLY_API_KEY,
    _copyToClipboard(str){
        navigator.clipboard.writeText(str)
        return true;
    },
    _constructWidgetCode(appId){
        return `<script board-app-widget="${appId}" src="${this.siteUrl}/embed/embed.js" defer></script>`
    },
    _randomString(len){
        let result = "";
        let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        let charactersLength = characters.length;

        for (let i = 0; i < len; i++) {
            result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    },
    _truncateString(str, len) {
        if (str) {
            if (str.length <= len) {
                return str;
            }
            return str.slice(0, len) + "...";
        }
        return str;
    },
}