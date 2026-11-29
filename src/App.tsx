import './App.css';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import ServiceCard from './components/ServiceCard.tsx';

const servicos = [
  { id: 1, nome: 'Corte', preco: 50, duracao: 40 },
  { id: 2, nome: 'Lavagem', preco: 30, duracao: 20 },
  { id: 3, nome: 'Hidratação', preco: 80, duracao: 60 },
  { id: 4, nome: 'Escova', preco: 40, duracao: 30 },
];

function App() {
  return (
    <>
      <div>
        <Header />
      </div>
      <div>
        <Hero/>
      </div>
      <div>
        <ul className="lista-servicos">
          {servicos.map((servico) => (
            <li key={servico.id}>
              <ServiceCard
                nome={servico.nome}
                preco={servico.preco}
                duracao={servico.duracao}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
