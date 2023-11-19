import React from 'react';
import { Menu, MenuButton, MenuList, MenuItem, IconButton } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import burger from '../assets/burger-menu.svg'; // Replace with your actual image path

export function MobileNavbar() {
    const { t } = useTranslation();

    const NavItem = ({ to, children }) => (
        <MenuItem
            as={NavLink}
            to={to}
            style={{
                fontSize: '18px',
                padding: '15px',
                color: 'white', // Set text color to white
                fontWeight: 'normal', // Adjust font-weight as needed
                _hover: { bg: 'var(--romani-light-blue)' }, // Change background on hover
                _activeLink: { bg: 'var(--romani-dark-blue)', color: 'white' }, // Style for active link
            }}
        >
            {children}
        </MenuItem>
    );

    return (
        <Menu>
            <MenuButton
                padding={5}
                border="none"
                bg={"transparent"}
                boxShadow="none"
                as={IconButton}
                aria-label={t('options')}
                icon={<img src={burger} width="40x" height="40px" alt="Menu" />}
                variant="unstyled"
                size="lg"
                display={{ sm: 'flex', md: 'none' }} // Only show on small screens
            />
            <MenuList
                padding={5}
                bg="var(--romani-blue)"
                border="none"
                boxShadow="none"
                borderRadius="8px" // Rounded edges
                marginRight={10}
                // ... other props
            >
                <NavItem to="/archive">{t('archive')}</NavItem>
                <NavItem to="/romanes">{t('romanes')}</NavItem>
                <NavItem to="/austria">{t('austria')}</NavItem>
                <NavItem to="/dialects">{t('dialects')}</NavItem>
                <NavItem to="/history">{t('history')}</NavItem>
                <NavItem to="/culture">{t('culture')}</NavItem>
                <NavItem to="/publications">{t('publication')}</NavItem>
            </MenuList>
        </Menu>
    );
}
