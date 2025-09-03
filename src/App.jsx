import Addvehicle from "./addvehicle";
import Bookvehicle from "./bookvehicle";
import Signup from "./signup";
import Login from "./login";
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Routes>
      <Route path="/addvehicle" element={<Addvehicle />} />
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/booking" element={<Bookvehicle />} />
    </Routes>
  );

}

export default App
