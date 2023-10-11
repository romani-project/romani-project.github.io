import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import {Navbar} from './components/Navbar';
import {Footer} from "./components/Footer";
import {Header} from './components/Header'
import {HomePage} from "./views/HomePage.tsx";
import {AustriaPage} from "./views/AustriaPage.tsx";
import {RomaniPage} from "./views/RomaniPage.tsx";

function App() {
    return (
        <div className="container" style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            background: "green"
        }}>
            <Router>
                <Header/>
                <div className="main" style={{
                    overflow: "hidden",
                    display: "flex",
                    background: "yellow"
                }}>
                    <aside style={{
                        flex: "0 0 240px",
                        borderRight: "2px solid black"
                    }}>
                        <Navbar/>
                    </aside>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        background: "orange",
                        overflow: "auto"
                    }}>
                        <Routes>
                            <Route index element={<HomePage />} />
                            <Route path="austria" element={<AustriaPage/>} />
                            <Route path="romani" element={<RomaniPage/>} />
                        </Routes>
                        <Footer/>
                    </div>
                </div>
            </Router>
        </div>
    );
}

export default App;
