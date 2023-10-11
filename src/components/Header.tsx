import {useTranslation} from "react-i18next";

export const Header = () => {
    const {t} = useTranslation();

    return (
        <div className="header" style={{
            display: "flex",
            borderBottom: "2px solid black",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 20px",
            height: "40px",
        }}>
            <span>{"[romani] project"}</span>
            <span>{t('archive')}</span>
            <span>{'[]'}</span>
        </div>
    );
};