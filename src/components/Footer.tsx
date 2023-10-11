import {useTranslation} from "react-i18next";
import {Link} from "react-router-dom";

export function Footer() {
    const {t} = useTranslation();


    return (
        <div className="footer" style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 20px",
            height: "40px",
            flexWrap: "wrap",
            gap: "10px",
            flexShrink: "0"
        }}>
            <Link to="/xx">{'[romani] project'}</Link>
            <Link to="/xx">{t('minorityPromotion')}</Link>
            <Link to="/xx">{t('federalAustria')}</Link>
            <Link to="/xx">{t('imprint')}</Link>
            <Link to="/xx">{t('privacyPolicy')}</Link>
        </div>
    );
}

