import './styles.css';
import CropForm from './components/CropForm';
import WeatherBox from './components/WeatherBox';
import AdviceBox from './components/AdviceBox';

function App() {
  return (
    <div className="container">
      <h1>🌿 AgriAdvisor AI</h1>
      <p style={{ textAlign: 'center', maxWidth: '600px', margin: 'auto', color: '#555' }}>
        Get personalized, AI-powered agricultural advice by providing details about your crop,
        its current stage, and your location.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginTop: '30px' }}>
        <div style={{ flex: '2' }}>
          <CropForm />
        </div>
        <div style={{ flex: '1' }}>
          <WeatherBox />
        </div>
      </div>

      <AdviceBox />

      <footer style={{ textAlign: 'center', marginTop: '50px', color: '#aaa' }}>
        © 2025 AgriAdvisor AI. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
