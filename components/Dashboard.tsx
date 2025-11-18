"use client";

import { useEffect, useState } from "react";
import SensorCard from "./SensorCard";

interface SensoresData {
  temperatura: number;
  corrente: number;
  tensao: number;
  potencia: number;
}

export default function Dashboard() {
  const [data, setData] = useState<SensoresData | null>(null);

  useEffect(() => {
    // Simula dados do ESP32
    const fetchData = async () => {
      setData({
        temperatura: Number((Math.random() * 40).toFixed(2)),
        corrente: Number((Math.random() * 20).toFixed(2)),
        tensao: Number((Math.random() * 15).toFixed(2)),
        potencia: Number((Math.random() * 100).toFixed(2)),
      });
    };

    fetchData();
    const interval = setInterval(fetchData, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main style={{
      minHeight: "80vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "#18181b",
      color: "#fff"
    }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "2rem" }}>
        Monitoramento ESP32 ⚡
      </h1>
      {!data ? (
        <p style={{ color: "#aaa" }}>Carregando dados...</p>
      ) : (
        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          background: "#222",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 4px 16px #0004"
        }}>
          <SensorCard nome="🌡️ Temperatura" valor={data.temperatura} unidade="°C" />
          <SensorCard nome="⚙️ Corrente" valor={data.corrente} unidade="A" />
          <SensorCard nome="🔌 Tensão" valor={data.tensao} unidade="V" />
          <SensorCard nome="⚡ Potência" valor={data.potencia} unidade="W" />
        </div>
      )}
    </main>
  );
}