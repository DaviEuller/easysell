import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="content">

        {/* Gradiente roxo diagonal */}
        <div className="purple-glow"></div>
        <div className="dark-overlay"></div>

        {/* Texto esquerda */}
        <div className="left">
          <h1>EASYSELL</h1>
          <p>
            Um Jeito mais <br />
            prático de <br />
            empreender
          </p>
        </div>

        {/* Card Login */}
        <div className="login-card">
          <div className="inputs">
            <input type="text" placeholder="Login..." />

            <input type="password" placeholder="Senha..." />

            <button className="forgot-password" onClick={() => navigate("/forget")}>
              Esqueceu a senha?
            </button>

            <div className="buttons">
              <button className="enter">Entrar</button>
              <button className="register" onClick={() => navigate("/cadastro")}>Cadastrar-se</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}