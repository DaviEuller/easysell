import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Forget() {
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

            <p>Digite a nova senha</p>

            <input type="password" placeholder="Nova senha..." />
            <input type="password" placeholder="Confirme a nova senha..." />



            <div className="buttons">
              <button className="enter" onClick={() => navigate("/")}>Enviar</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}