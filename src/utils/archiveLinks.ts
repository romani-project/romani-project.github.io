const GITHUB_RELEASE_ASSET_PATH = '/releases/download/archive-v1/';
const GOOGLE_VIEWER_URL = 'https://docs.google.com/gview?embedded=true&url=';
const AUDIO_PLAYER_URL = '/audio.html';

const getArchiveFileName = (url: string): string => {
    try {
        const {pathname} = new URL(url);
        return decodeURIComponent(pathname.split('/').pop() || 'Audio');
    } catch {
        return 'Audio';
    }
};

export const isArchivePdfUrl = (url?: string): boolean => {
    return Boolean(
        url &&
        url.includes(GITHUB_RELEASE_ASSET_PATH) &&
        /\.pdf(?:[?#]|$)/i.test(url)
    );
};

export const isArchiveAudioUrl = (url?: string): boolean => {
    return Boolean(
        url &&
        url.includes(GITHUB_RELEASE_ASSET_PATH) &&
        /\.(?:mp3|m4a|ogg|wav|flac)(?:[?#]|$)/i.test(url)
    );
};

export const getArchiveOpenUrl = (url?: string): string | undefined => {
    if (!url) {
        return url;
    }

    if (isArchivePdfUrl(url)) {
        return `${GOOGLE_VIEWER_URL}${encodeURIComponent(url)}`;
    }

    if (isArchiveAudioUrl(url)) {
        const params = new URLSearchParams({
            src: url,
            title: getArchiveFileName(url),
        });

        return `${AUDIO_PLAYER_URL}?${params.toString()}`;
    }

    return url;
};
