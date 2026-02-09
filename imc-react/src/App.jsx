import { useMemo, useState } from "react";
import "./App.css";

function parseNumber(value) {
  if (typeof value !== "string") return NaN;
  const normalized = value.replace(",", ".").trim();
  const n = Number(normalized);
  return Number.isFinite(n) ? n : NaN;
}

function getClassificacao(imc) {
  if (!Number.isFinite(imc)) return "";
  if (imc < 18.5) return "Abaixo do peso";
  if (imc < 25) return "Peso normal";
  if (imc < 30) return "Sobrepeso";
  if (imc < 35) return "Obesidade grau I";
  if (imc < 40) return "Obesidade grau II";
  return "Obesidade grau III";
}

export default function App() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");

  const { imc, classificacao } = useMemo(() => {
    const a = parseNumber(altura);
    const p = parseNumber(peso);

    if (!Number.isFinite(a) || !Number.isFinite(p) || a <= 0 || p <= 0) {
      return { imc: null, classificacao: "" };
    }

    const valor = p / (a * a);
    return { imc: valor, classificacao: getClassificacao(valor) };
  }, [altura, peso]);

  const imcFormatado = imc === null ? "--" : imc.toFixed(2);

  return (
    <div className="page">
      <main className="card">
        <header className="header">
          <h1>Calculadora de IMC</h1>
          <p>Preencha altura (m) e peso (kg) para ver IMC e classificação.</p>
        </header>

        <form className="form" onSubmit={(e) => e.preventDefault()}>
          <div className="field">
            <label htmlFor="altura">Altura (m)</label>
            <input
              id="altura"
              type="text"
              inputMode="decimal"
              placeholder="Ex: 1.75"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="peso">Peso (kg)</label>
            <input
              id="peso"
              type="text"
              inputMode="decimal"
              placeholder="Ex: 82.5"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              autoComplete="off"
            />
          </div>
        </form>

        <section className="result">
          <div className="resultBox">
            <span className="resultLabel">IMC</span>
            <span className="resultValue">{imcFormatado}</span>
          </div>

          <div className="resultBox">
            <span className="resultLabel">Classificação</span>
            <span className="resultValue">{classificacao || "--"}</span>
          </div>
        </section>

        <section className="table">
          <h2>Tabela de classificação</h2>
          <ul>
            <li>Abaixo de 18,5: Abaixo do peso</li>
            <li>18,5 a 24,9: Peso normal</li>
            <li>25,0 a 29,9: Sobrepeso</li>
            <li>30,0 a 34,9: Obesidade grau I</li>
            <li>35,0 a 39,9: Obesidade grau II</li>
            <li>40,0 ou mais: Obesidade grau III</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
