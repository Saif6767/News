import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/Home/Home';
import VideoSection from './pages/VideoSection/VideoSection';
import Searchbar from './pages/Searchbar/Searchbar';
import WebStory from './pages/WebStory/WebStory';
import FAQ from './pages/FAQ/FAQ';
import Signup from './pages/Signup/Signup';
import { ThemeProvider } from "./components/ThemeContext";
import Local from "./pages/local/Local";
import Sports from './pages/Sports/Sports'
import BiharElection from './pages/BiharElection/BiharElection'
import BhaskarKhaas from './pages/BhaskarKhaas/BhaskarKhaas'
import Cricket from './pages/Cricket/Cricket'
import DBOriginal from './pages/DBOriginal/DBOriginal'
import Entertainment from "./pages/Entertainment/Entertainment";
import Career from "./pages/Career/Career";
import Business from "./pages/Business/Business";
import Lifestyle from "./pages/Lifestyle/Lifestyle";
import Jeevanmantra from "./pages/Jeevanmntra/Jeevanmantra";
import Women from "./pages/Women/Women";
import National from "./pages/National/National";
import Internationa from "./pages/International/International";
import Rashifal from "./pages/Rashifal/Rashifal";
import Techauto from "./pages/TeachAuto/Techauto";
import Nofakenews from "./pages/NoFakeNews/Nofakenews";
import Opinion from "./pages/Opinion/Opinion";
import Madhurima from "./pages/Madhurima/Madhurima";
import Magazine from "./pages/Magazine/Magazine";
import Happylife from "./pages/Happylife/Happylife";
import Utility from "./pages/Utility/Utility";
import ScrollToTop from "./components/ScrollToTop";
import OTPVerify from "./components/OTPVerify";
import Account from "./components/Account";
import ProfileEditPage from "./pages/ProfileEdit/ProfileEditPage";
import EPaper from "./pages/E-paper/Epaper";


const App = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-300">
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/videos" element={<VideoSection />} />
            <Route path="/search" element={<Searchbar />} />
            <Route path="/web-stories" element={<WebStory />} />
            <Route path="/e-paper" element={<EPaper />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/otp-verify" element={<OTPVerify />} />
            <Route path="/account-settings" element={<Account />} />
            <Route path="/profile-edit" element={<ProfileEditPage />} />
            <Route path="/local" element={<Local />} />
            <Route path="/bhaskar-khaas" element={<BhaskarKhaas />} />
            <Route path="/bihar-election" element={<BiharElection />} />
            <Route path="/sports" element={<Sports />} />
            <Route path="/sports/cricket" element={<Cricket />} />
            <Route path="/db-original" element={<DBOriginal />} />
            <Route path="/entertainment" element={<Entertainment />} />
            <Route path="/career" element={<Career />} />
            <Route path="/business" element={<Business />} />
            <Route path="/lifestyle" element={<Lifestyle />} />
            <Route path="/jeevan-mantra" element={<Jeevanmantra />} />
            <Route path="/women" element={<Women />} />
            <Route path="/national" element={<National />} />
            <Route path="/international" element={<Internationa />} />
            <Route path="/rashifal" element={<Rashifal />} />
            <Route path="/tech-auto" element={<Techauto />} />
            <Route path="/no-fake-news" element={<Nofakenews />} />
            <Route path="/opinion" element={<Opinion />} />
            <Route path="/madhurima" element={<Madhurima />} />
            <Route path="/magazine" element={<Magazine />} />
            <Route path="/happy-life" element={<Happylife />} />
            <Route path="/utility" element={<Utility />} />
          </Routes>
        </Router>
      </div>
    </ThemeProvider>
  );
};

export default App;
