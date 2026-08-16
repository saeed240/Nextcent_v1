import { useRef } from "react";

//internal import
import {
  Home,
  Features,
  Community,
  Blog,
  Pricing,
  Register,
  Navbar,
  Footer,
} from "./components";
import "./global.scss";

function App() {
  const formRef = useRef(null);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar formRef={formRef} />
      <main id="main-content">
        <Home formRef={formRef} />
        <Features />
        <Community />
        <Blog />
        <Pricing />
        <Register formRef={formRef} />
      </main>
      <Footer />
    </>
  );
}

export default App;
