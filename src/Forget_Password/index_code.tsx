import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Forget1() {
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
          <h2 className="card-title">Digite o código de recuperação enviado no email para a confirmação da redefinição da sua senha</h2>
          <div className="inputs">
            <div className="code-inputs">
              <input type="text" placeholder="" maxLength="1" className="code-digit" />
              <input type="text" placeholder="" maxLength="1" className="code-digit" />
              <input type="text" placeholder="" maxLength="1" className="code-digit" />
              <input type="text" placeholder="" maxLength="1" className="code-digit" />
            </div>

            <div className="buttons">
              <button className="enter" onClick={() => navigate("/forget-new-password")}>Enviar</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}