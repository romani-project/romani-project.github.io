import {HashRouter as Router, Route, Routes, useLocation} from "react-router-dom";
import {Box, Container, Flex} from '@chakra-ui/react';
import {useMediaQuery} from "react-responsive";

import {Navbar} from './components/Navbar';
import {Footer} from "./components/Footer";
import {Header} from './components/Header'
import {AustriaPage} from "./pages/AustriaPage";
import {RomaniPage} from "./pages/RomaniPage";
import {MobileHeader} from "./components/MobileHeader";
import {HistoryPage} from "./pages/HistoryPage.tsx";
import {CulturePage} from "./pages/CulturePage.tsx";
import {PublicationsPage} from "./pages/PublicationsPage.tsx";
import {DialectsPage} from "./pages/DialectsPage.tsx";
import LanguageToggle from "./components/LocalizationSwitcher.tsx";
import {ImpressumPage} from "./pages/ImpressumPage.tsx";
import {HomePage} from "./pages/HomePage.tsx";
import {ArchivePage} from "./pages/ArchivePage.tsx";


function AppWrapper() {
    return (
        <Router>
            <App />
        </Router>
    );
}

function App() {
    const isMobileDevice = useMediaQuery({ query: '(max-width: 768px)' });
    const location = useLocation();
    const showNavbar = location.pathname !== "/" && !isMobileDevice;

    return (
        <Container
            maxW="container.xl"
            p={0} h="100vh"
            display="flex"
            flexDirection="column"
        >
            <LanguageToggle/>
            {isMobileDevice ? <MobileHeader/> : <Header/>}
            <Flex overflow="hidden">
                {showNavbar && (
                    <Box
                        as="aside"
                        flex="0 0 320px"
                        borderRight="1px solid black"
                    >
                        <Navbar/>
                    </Box>
                )}
                <Flex direction="column" flex="1" overflow="auto">
                    {isMobileDevice && showNavbar && <Navbar/>}
                    <Routes>
                        <Route index element={<HomePage/>}/>
                        <Route path="archive" element={<ArchivePage/>}/>
                        <Route path="austria" element={<AustriaPage/>}/>
                        <Route path="romanes" element={<RomaniPage/>}/>
                        <Route path="history" element={<HistoryPage/>}/>
                        <Route path="culture" element={<CulturePage/>}/>
                        <Route path="publications" element={<PublicationsPage/>}/>
                        <Route path="dialects" element={<DialectsPage/>}/>
                        <Route path="impressum" element={<ImpressumPage/>}/>
                    </Routes>
                    <Footer/>
                </Flex>
            </Flex>
        </Container>
    );
}

export default AppWrapper;


