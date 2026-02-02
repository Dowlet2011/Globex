import { Route, Routes } from "react-router-dom";
import Main from "./pages/Main";
import Header from "./components/Header";
import GoBack from "./pages/GoBack";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="goBack" element={<GoBack />} />
      </Routes>
    </>
  );
}

export default App;
