
import { useState } from "react";
import Countdown from "./components/Countdown";
import BirthdayReveal from "./components/BirthdayReveal";
import LetterScreen from "./components/LetterScreen";
import VoiceMessage from "./components/VoiceMessage";
import PhotoMemories from "./components/PhotoMemories";
import SpecialDates from "./components/SpecialDates";
import HiralVishwaniPortrait from "./components/HiralVishwaniPortrait";


function App() {
 const [screen, setScreen] = useState(() =>
  new Date() >= new Date(2026, 10, 09)
    ? "birthday"
    : "countdown"
);

  return (
    <main>
      {screen === "countdown" && (
        <Countdown onContinue={() => setScreen("birthday")} />
      )}

      {screen === "birthday" && (
        <BirthdayReveal onContinue={() => setScreen("letter")} />
      )}

      {screen === "letter" && (
        <LetterScreen onContinue={() => setScreen("voice")} />
      )}

      {screen === "voice" && (
        <VoiceMessage onContinue={() => setScreen("memories")} />
      )}

      {screen === "memories" && (
        <HiralVishwaniPortrait onContinue={() => setScreen("dates")} />
      )}

      {screen === "dates" && (
        <SpecialDates onContinue={() => setScreen("final")} />
      )}
    </main>
  );
}

export default App;
