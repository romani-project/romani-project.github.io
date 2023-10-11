import { useTranslation } from 'react-i18next';
import { Link } from "react-router-dom";

export function Navbar() {
    const { t } = useTranslation();
    return (
        <div className="navbar">
            <div className="navbar-title">Archiv</div>
            <Link className="navbar-link" to="/romanes">{t('romanes')}</Link>
            <Link className="navbar-link" to="/dialects">{t('dialects')}</Link>
            <Link className="navbar-link" to="/history">{t('history')}</Link>
            <Link className="navbar-link" to="/culture">{t('culture')}</Link>
            <Link className="navbar-link" to="/publication">{t('publications')}</Link>
        </div>
    );
}
