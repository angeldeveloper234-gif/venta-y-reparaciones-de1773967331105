import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Contact } from "./pages/Contact";
import { UserProvider } from "@/context/UserContext";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { StickyCallBar } from "@/components/ui/StickyCallBar";

function App() {
    return (
        <UserProvider>
            <Router>
                <div className="relative min-h-screen bg-[#0a0a0b] overflow-x-hidden">
                    <div className="noise-bg" />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                    <Footer />
                    <WhatsAppWidget />
                    <StickyCallBar />
                </div>
            </Router>
        </UserProvider>
    );
}

export default App;