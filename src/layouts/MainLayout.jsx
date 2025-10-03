import React from 'react'
import Navbar from '../components/Navbar'
import VoiceAssistant from '../components/VoiceAssistant'

export default function MainLayout({ children }) {
  return (
    <div className="app-root">
      <Navbar />

      <main className="container">{children}</main>

      <footer className="footer-sample" style={{ 
        textAlign: 'center', 
        padding: '20px', 
        background: '#111', 
        color: '#fff',
        lineHeight: '1.6'
      }}>
        <p>
          <strong>English:</strong> ArthaSetu is a bridge to financial well-being, helping users manage accounts, track balances, and perform transactions easily.
        </p>
        <p>
          <strong>Hindi:</strong> अर्थसेतु वित्तीय कल्याण का सेतु है, जो उपयोगकर्ताओं को अपने खाते प्रबंधित करने, बैलेंस देखने और लेन-देन आसानी से करने में मदद करता है।
        </p>
        <p>
          <strong>Kannada:</strong> ಅರ್ಥಸೇತು ಹಣಕಾಸಿನ ಸುಖ-ಸಂಪನ್ನತೆಗೆ ಸೇತುವೆ, ಇದು ಬಳಕೆದಾರರಿಗೆ ತಮ್ಮ ಖಾತೆಗಳನ್ನು ಸುಲಭವಾಗಿ ನಿರ್ವಹಿಸಲು, ಶೇಖರಣೆಯನ್ನು ಪರಿಶೀಲಿಸಲು ಮತ್ತು ಲೆನ್ದೆನಗಳನ್ನು ಸಹಜವಾಗಿ ನಡೆಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.
        </p>
      </footer>

      <VoiceAssistant />
    </div>
  )
}
