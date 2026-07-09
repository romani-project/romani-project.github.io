import {useTranslation} from "react-i18next";
import archiveData from "./archiveData.json";

export type ArchivePage =
    | "language"
    | "austria"
    | "history"
    | "culture"
    | "dialects"
    | "publications";

export const useArchiveData = (page: ArchivePage) => {
    const {i18n} = useTranslation();
    const locale = i18n.resolvedLanguage?.startsWith("de") ? "de" : "en";
    const localizedPage = archiveData[page] as Record<"de" | "en", any[]>;

    return {
        data: localizedPage[locale],
        isLoading: false,
        error: null as Error | null,
    };
};
