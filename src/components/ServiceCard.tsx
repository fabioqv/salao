import './ServiceCard.css';

type ServiceCardProps = {
  nome: string;
  preco: number;
  duracao: number;
};

function ServiceCard({ nome, preco, duracao }: ServiceCardProps) {
  return (
    <>
      <div className="servicecard">
        <h3 className="servicecard-nome"> {nome} </h3>
        <p className="servicecard-info">
          {' '}
          Valor: {preco} - Tempo: {duracao}{' '}
        </p>
      </div>

      <div></div>
    </>
  );
}

export default ServiceCard;
