import "./App.css";
import Navbar from "./Navbar.js";
import Home from "./Home.js";
import { Route, Routes } from "react-router-dom";
import Create from "./Create.js";
import BlogDetails from "./BlogDetails.js";
import NotFound from "./NotFound.js";

const App = () => {
  return (
    <div className="App">
      <Navbar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/create" element={<Create />} />
          <Route path="/blogs/:id" element={<BlogDetails />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
