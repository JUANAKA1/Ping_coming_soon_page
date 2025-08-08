import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import Form from "./components/Form";
import Hero from "./components/Hero";

const App = () => {
  return (
    <main className="font-Libre_Franklin text-Gray-400 p-8 text-center">
      <Hero />
      <Form />
      <Dashboard />
      <Footer />
    </main>
  );
};
export default App;
