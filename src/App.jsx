import { Routes, Route } from "react-router-dom";
import { Header, Footer } from "./components";
import { Home } from "./pages";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/results" element={<></>}/>
          <Route path="/login" element={<></>}/>
          <Route path="/about" element={<></>}/>
          <Route path="/contact" element={<></>}/>
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
