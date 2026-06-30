import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

import Landing from "@/pages/Landing";
import Stylist from "@/pages/Stylist";
import Wardrobe from "@/pages/Wardrobe";
import Chat from "@/pages/Chat";
import SavedOutfits from "@/pages/SavedOutfits";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/stylist" element={<Stylist />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/chat" element={<Chat />} />
          <Route path="/saved" element={<SavedOutfits />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="bottom-right" theme="light" />
    </div>
  );
}

export default App;
