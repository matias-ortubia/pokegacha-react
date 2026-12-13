import { Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar/Navbar";
import { GachaPage } from "./pages/GachaPage";
import { ObtainedPage } from "./pages/ObtainedPage";

function App() {
    return (
        <>
            <header className="appHeader">
                <h1 className="title">PokeGacha</h1>
                <Navbar />
            </header>
            <div id="appContainer">
                <Routes>
                    <Route path="/" element={<GachaPage />} />
                    <Route path="/obtained" element={<ObtainedPage />} />
                </Routes>
            </div>
        </>
    );
}

export default App;
