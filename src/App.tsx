import {BrowserRouter as Router} from "react-router-dom";
import {Navbar} from './components/Navbar';
import {Footer} from "./components/Footer";
import {Header} from './components/Header'
import {EntryPageImageDisplay} from "./components/EntryPageImageDisplay";
import {HomePage} from "./views/HomePage.tsx";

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
                        flex: "0 0 240px"
                    }}>
                        <Navbar/>
                    </aside>
                    <div style={{
                        display: "flex",
                        flexDirection: "column",
                        background: "orange",
                        overflow: "auto"
                    }}>
                        <HomePage></HomePage>
                        <Footer/>
                    </div>
                </div>
            </Router>
        </div>
    );
}

export default App;
