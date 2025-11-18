interface SensorCardProps {
  nome: string;
  valor: number;
  unidade: string;
}

export default function SensorCard({ nome, valor, unidade }: SensorCardProps) {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      width: '200px',
      margin: '10px'
    }}>
      <h3>{nome}</h3>
      <p style={{ fontSize: '1.5rem' }}>{valor} {unidade}</p>
    </div>
  );
}
