import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Parent from "./hooks/useParams/parent/parent";
import Child from "./hooks/useParams/child/child";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Parent />} />
          <Route path="/child/:id" element={<Child />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
