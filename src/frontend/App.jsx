import { Dashboard } from './pages/Dashboard.jsx';
import './styles/tailwind.css';

function App() {
  return (
    <div className="dark w-full h-screen bg-dark-bg overflow-hidden relative">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/background.jpg)' }}
      />
      {/* Dark overlay for better readability */}
      <div className="absolute inset-0 bg-black/70" />
      {/* Content */}
      <div className="relative z-10 w-full h-full">
        <Dashboard />
      </div>
    </div>
  );
}

export default App;
