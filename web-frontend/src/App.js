import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Upload from "./Upload";
import Results from "./Results";
import History from "./History";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Upload />} />
        <Route path="/results" element={<Results />} />
        <Route path="/history" element={<History />} />

      </Routes>
    </Router>
  );
}
export default App;
