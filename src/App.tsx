import { Routes, Route } from "react-router-dom";
import Login from "./Login/index.tsx";
import Forget1 from "./Forget_Password/index_code.tsx";
import Forget from "./Forget_Password/index.tsx";
import ForgetNewPassword from "./Forget_Password/index_new_password.tsx";
import Cadastro from "./Cadastro/index.tsx";
import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/forget" element={<Forget />} />
      <Route path="/forget-code" element={<Forget1 />} />
      <Route path="/forget-new-password" element={<ForgetNewPassword />} />
      <Route path="/cadastro" element={<Cadastro />} />
    </Routes>
  );
}

export default App;