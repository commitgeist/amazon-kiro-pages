import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import UseCases from "./components/UseCases";
import SpecFlow from "./components/SpecFlow";
import CodeShowcase from "./components/CodeShowcase";
import Automation from "./components/Automation";
import Workflow from "./components/Workflow";
import Comparison from "./components/Comparison";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import Docs from "./pages/Docs";

function currentPath() {
  const path = window.location.pathname.replace(/\/+$/, "");
  return path || "/";
}

export default function App() {
  const [path, setPath] = useState(currentPath);

  useEffect(() => {
    const onPop = () => setPath(currentPath());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const isDocs = path === "/docs";

  return (
    <>
      <Navbar />
      <main>
        {isDocs ? (
          <Docs />
        ) : (
          <>
            <Hero />
            <Features />
            <UseCases />
            <SpecFlow />
            <CodeShowcase />
            <Automation />
            <Workflow />
            <Comparison />
            <CallToAction />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
