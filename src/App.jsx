import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AviatorDashboard() {
  const [historico, setHistorico] = useState([
    1.2, 1.8, 2.5, 1.4, 10.2,
  ]);

  useEffect(() => {
    const intervalo = setInterval(() => {
      const novoValor = Number(
        (Math.random() * 15 + 1).toFixed(1)
      );

      setHistorico((prev) => {
        const atualizado = [novoValor, ...prev];

        return atualizado.slice(0, 20);
      });
    }, 2000);

    return () => clearInterval(intervalo);
  }, []);

  const dadosGrafico = historico.map((valor, index) => ({
    rodada: index + 1,
    multiplicador: valor,
  }));

  const velasBaixas = historico.filter((v) => v < 2).length;
  const velasRosas = historico.filter((v) => v >= 10).length;

  return (
    <div
      style={{
        background: "#050505",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "40px",
        }}
      >
        ✈️ Painel Aviator
      </h1>

      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          marginTop: "20px",
          flexWrap: "wrap",
          gap: "15px",
        }}
      >
        <div
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "15px",
            width: "150px",
            textAlign: "center",
          }}
        >
          <h2>{velasBaixas}</h2>
          <p>Velas Baixas</p>
        </div>

        <div
          style={{
            background: "#111",
            padding: "20px",
            borderRadius: "15px",
            width: "150px",
            textAlign: "center",
          }}
        >
          <h2>{velasRosas}</h2>
          <p>Velas Rosas</p>
        </div>
      </div>

      <div
        style={{
          marginTop: "40px",
          background: "#111",
          padding: "20px",
          borderRadius: "20px",
        }}
      >
        <h2>📈 Histórico</h2>

        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={dadosGrafico}>
            <XAxis dataKey="rodada" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />

            <Line
              type="monotone"
              dataKey="multiplicador"
              stroke="#00ff99"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          marginTop: "40px",
        }}
      >
        {historico.map((valor, index) => (
          <div
            key={index}
            style={{
              background:
                valor >= 10
                  ? "#ff66cc"
                  : valor >= 2
                  ? "#00aa00"
                  : "#ff2222",

              padding: "18px",
              borderRadius: "12px",
              minWidth: "80px",
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "22px",
            }}
          >
            {valor}x
          </div>
        ))}
      </div>
    </div>
  );
}