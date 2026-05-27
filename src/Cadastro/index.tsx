import { useNavigate } from "react-router-dom";
import "./style.css";

export default function cadastro() {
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

            <input type="text" placeholder="Nome..." />

            <input type="date" placeholder="idade" />

            <input type="text" placeholder="Codigo Da empresa ..." />

            <div className="buttons">
              <button className="enter" onClick={() => navigate("/")}>Entrar</button>
              <button className="register" onClick={() => navigate("/")}>Cadastrar-se</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}