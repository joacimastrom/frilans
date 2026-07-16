import "@fontsource/figtree/400.css";
import "@fontsource/figtree/500.css";
import "@fontsource/figtree/600.css";
import "@fontsource/figtree/700.css";
import "@fontsource/figtree/800.css";
import CalculationSteps from "./components/Form/CalculationSteps";
import Form from "./components/Form/Form";
import Footer from "./components/Footer";
import Header from "./components/Header";

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Form />
        <CalculationSteps />
      </main>
      <Footer />
    </div>
  );
}

export default App;
