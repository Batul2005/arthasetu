import React, { useState, useEffect } from "react";
import { t, getLanguage } from "../utils/translator";

export default function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const lang = getLanguage();

  // Initialize SpeechRecognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const r = new SpeechRecognition();
    r.lang = lang === "hi" ? "hi-IN" : lang === "kn" ? "kn-IN" : "en-US";
    r.continuous = true;
    r.interimResults = true;

    r.onresult = (e) => {
      const last = e.results.length - 1;
      const text = e.results[last][0].transcript.toLowerCase().trim();
      handleCommand(text);
    };

    r.onerror = () => setListening(false);
    r.onend = () => setListening(false);

    setRecognition(r);
  }, [lang]);

  // Speech synthesis
  const speak = (text) => {
    if (!window.speechSynthesis) return alert("Speech not supported");
    // Stop recognition while speaking
    if (recognition && listening) recognition.stop();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "hi" ? "hi-IN" : lang === "kn" ? "kn-IN" : "en-US";

    utter.onend = () => {
      // Resume recognition if still listening
      if (recognition && listening) recognition.start();
    };

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  };

  // Handle voice commands
  const handleCommand = (text) => {
    const user = JSON.parse(localStorage.getItem("currentUser") || "null");
    const acc = user && user.accounts && user.accounts[0];

    if (/balance|my balance|check balance/i.test(text)) {
      speak(
        (t("voice.yourBalance") || "Your balance is: ") +
          (acc ? acc.balance : t("voice.noAccount") || "no account")
      );
    } else if (/help|assist/i.test(text)) {
      speak(
        "I can assist you with checking your balance, depositing or withdrawing money, and provide information about Arthasetu."
      );
    } else if (/hello|hi/i.test(text)) {
      speak(
        "Hello! I am your Arthasetu assistant. I can help you operate the platform and answer your queries."
      );
    } else if (/who are you|what are you/i.test(text)) {
      speak(
        "I am Arthasetu's voice assistant. I am designed to help users navigate and use Arthasetu effectively."
      );
    } else {
      speak(t("voice.didntUnderstand") || "Sorry, I didn't understand that. Please try again.");
    }
  };

  // Start/stop recognition
  const toggleListening = () => {
    if (!recognition) return speak("Speech recognition not supported in your browser.");

    if (!listening) {
      recognition.start();
      setListening(true);
      speak(
        "I am now listening. You can ask about your balance, operations, or general Arthasetu details."
      );
    } else {
      recognition.stop();
      setListening(false);
      speak("Stopped listening.");
    }
  };

  // Speak Arthasetu details on button click
  const speakAboutArthasetu = () => {
    const text = `
      Arthasetu is a unique platform designed to help users manage accounts,
      donate items, and buy/sell products seamlessly.
      You can check your balance, deposit or withdraw money, and I can guide you through operations.
      Simply click listen and ask your queries to me, the Arthasetu assistant.
    `;
    speak(text);
  };

  return (
    <div className="voice-fixed">
      <button onClick={speakAboutArthasetu}>
        {t("voice.speak") || "About Arthasetu"}
      </button>
      <button onClick={toggleListening}>
        {listening ? t("voice.listening") || "Listening..." : t("voice.listen") || "Listen"}
      </button>
    </div>
  );
}
