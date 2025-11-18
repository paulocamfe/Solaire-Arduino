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

 // ...existing code...
// ...existing code...
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://192.168.137.181/estado", {
          method: "GET",
        }); // Troque para o IP do seu ESP32
        if (!response.ok) throw new Error("Erro ao buscar dados do ESP32");
        const json = await response.json();
        setData(json);
      } catch (error) {
        console.error("Erro ao buscar dados:", error);
        setData(null);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 7000);
    return () => clearInterval(interval);
  }, []);
// ...existing code...
// ...existing code...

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