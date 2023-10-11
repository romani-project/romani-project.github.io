import {useTranslation} from "react-i18next";

export const EntryPageTextDisplay = () => {

    const {t} = useTranslation();

    return (
        <>
            <p>{t('entryText')}</p>
        </>
    );
};