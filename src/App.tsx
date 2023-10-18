import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {Box, Container, Flex} from '@chakra-ui/react';
import {useMediaQuery} from "react-responsive";

import {Navbar} from './components/Navbar';
import {Footer} from "./components/Footer";
import {Header} from './components/Header'
import {HomePage} from "./views/HomePage";
import {AustriaPage} from "./views/AustriaPage";
import {RomaniPage} from "./views/RomaniPage";
import {MobileHeader} from "./components/MobileHeader";
import {HistoryPage} from "./views/HistoryPage.tsx";
import {fetchData} from "./services/strapiService.ts";
import {EndpointTypes} from "./services/strapiConsts.ts";

function App() {

    console.log('trying to fetch data in main app..')
    const romaniLanguage = fetchData(EndpointTypes.RomaniLanguageGerman);

    const isMobileDevice = useMediaQuery({query: '(max-width: 768px)'});

    return (
        <Container maxW="container.xl" p={0} h="100vh" display="flex" flexDirection="column">
            <Router>
                {isMobileDevice ? <MobileHeader/> : <Header/>}
                <Flex overflow="hidden">
                    {!isMobileDevice && (
                        <Box
                            as="aside"
                            flex="0 0 320px"
                            borderRight="2px solid black"
                        >
                            <Navbar/>
                        </Box>
                    )}
                    <Flex direction="column" flex="1" overflow="auto">
                        {isMobileDevice && <Navbar/>}
                        <Routes>
                            <Route index element={<HomePage/>}/>
                            <Route path="austria" element={<AustriaPage/>}/>
                            <Route path="romanes" element={<RomaniPage/>}/>
                            <Route path="history" element={<HistoryPage/>}/>
                        </Routes>
                        <Footer/>
                    </Flex>
                </Flex>
            </Router>
        </Container>
    );
}

export default App;
