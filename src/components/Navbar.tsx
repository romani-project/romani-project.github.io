import {useTranslation} from 'react-i18next';
import {NavLink} from 'react-router-dom';
import {Link, useMediaQuery} from '@chakra-ui/react';

export function Navbar() {
    const {t} = useTranslation();
    const [isMobile] = useMediaQuery("(max-width: 750px)");

    const linkStyles = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'start',
        fontSize: isMobile ? '16px' : '20px',
        paddingLeft: isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)',
        borderBottom: '2px solid black',
        transition: 'background 0.3s ease',
        height: isMobile ? '45px' : '60px',
        minHeight: isMobile ? '45px' : '60px'
    };

    const NavItem = ({to, children, sx={}}) => (
        <Link as={NavLink} to={to} end sx={{...linkStyles, ...sx}}>
            {children}
        </Link>
    );

    return (
        <>
            <NavItem
                to="/"
                sx={{
                    fontSize: isMobile ? '50px' : '60px',
                    height: isMobile ? '100px' : '160px',
                    minHeight: isMobile ? '100px' : '160px',
                    alignItems: 'flex-end',
                    paddingBottom: isMobile ? '10px' : '20px'
                }}
            >
                {t('archive')}
            </NavItem>
            <NavItem to="/romanes">{t('romanes')}</NavItem>
            <NavItem to="/austria">{t('austria')}</NavItem>
            <NavItem to="/dialects">{t('dialects')}</NavItem>
            <NavItem to="/history">{t('history')}</NavItem>
            <NavItem to="/culture">{t('culture')}</NavItem>
            <NavItem to="/publications">{t('publication')}</NavItem>
        </>
    );
}
