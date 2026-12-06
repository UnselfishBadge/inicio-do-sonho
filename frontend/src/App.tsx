import { useEffect, useState } from "react";

type ApiStatus = "checking" | "online" | "offline";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

function App() {
  const [apiStatus, setApiStatus] = useState<ApiStatus>("checking");

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiBaseUrl}/api/v1/health`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`A API respondeu com status ${response.status}`);
        }
        return response.json();
      })
      .then((data: { status: string }) => {
        setApiStatus(data.status === "ok" ? "online" : "offline");
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
        setApiStatus("offline");
      });

    return () => controller.abort();
  }, []);

  const statusText = {
    checking: "Verificando conexão",
    online: "API conectada",
    offline: "API indisponível",
  }[apiStatus];

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Início do Sonho, página inicial">
          <span className="brand-mark" aria-hidden="true">
            i
          </span>
          <span>início do sonho</span>
        </a>
        <span className={`api-badge api-badge--${apiStatus}`}>
          <span className="status-dot" aria-hidden="true" />
          {statusText}
        </span>
      </header>

      <section className="hero" aria-labelledby="welcome-title">
        <div className="hero-copy">
          <p className="eyebrow">UM ESPAÇO PARA COMEÇAR</p>
          <h1 id="welcome-title">
            Toda grande história começa com <em>um primeiro passo.</em>
          </h1>
          <p className="intro">
            Seu projeto está no ar. Esta é a base da experiência — pronta para
            ganhar forma a partir da sua ideia.
          </p>
          <a className="primary-link" href="/api/v1/health">
            Conhecer a API <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="illustration" aria-hidden="true">
          <div className="sun" />
          <div className="orbit orbit--one" />
          <div className="orbit orbit--two" />
          <div className="spark spark--one">✳</div>
          <div className="spark spark--two">✳</div>
          <div className="landscape landscape--back" />
          <div className="landscape landscape--front" />
          <div className="illustration-caption">um novo começo</div>
        </div>
      </section>

      <footer className="footer">
        <span>Feito para tirar ideias do papel.</span>
        <a href="http://localhost:8000/docs" target="_blank" rel="noreferrer">
          Documentação da API <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </main>
  );
}

export default App;
