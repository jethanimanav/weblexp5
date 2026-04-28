import './App.css';
import FormComponent from './FormComponent';

function App() {
  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">React Form Demo</p>
        <h1>User Details Form</h1>
        <p className="intro">
          Enter the user details below. On submission, the validated data will
          be shown on the screen immediately.
        </p>
        <FormComponent />
      </section>
    </main>
  );
}

export default App;
