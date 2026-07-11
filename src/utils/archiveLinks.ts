const GITHUB_RELEASE_ASSET_PATH = '/releases/download/archive-v1/';
const GOOGLE_VIEWER_URL = 'https://docs.google.com/gview?embedded=true&url=';

export const isArchivePdfUrl = (url?: string): boolean => {
    return Boolean(
        url &&
        url.includes(GITHUB_RELEASE_ASSET_PATH) &&
        /\.pdf(?:[?#]|$)/i.test(url)
    );
};

export const getArchiveOpenUrl = (url?: string): string | undefined => {
    if (!url || !isArchivePdfUrl(url)) {
        return url;
    }

    return `${GOOGLE_VIEWER_URL}${encodeURIComponent(url)}`;
};
