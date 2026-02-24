import RegistrationForm from './RegistrationForm';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Lab 4.1: Event Handling</h1>
      {/* Подключаем нашу форму */}
      <RegistrationForm />
      
      <p style={{ marginTop: '20px', fontSize: '0.8rem', color: '#666' }}>
        Note: This form uses synthetic events and controlled components 
        as described in Chapter 4.
      </p>
    </div>
  );
}

export default App;