import Header from '../components/Header';
import Dashboard from '../components/Dashboard';

export default function Home() {
  return (
    <div>
      <Header />
      <main style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Painel de Monitoramento em Tempo Real</h2>
        <Dashboard />
      </main>
    </div>
  );
}
