// import {Image} from 'next/image';
import '@/components/Card.css';

function Card({name, email, photo}) {

  return (
    <div className="card">
      <div className = "card-text-area">
        <h2>{name}</h2>
        <p>{email}</p>
      </div>
      <div className = "card-image-area">
        
        <img className='imagenPerfil' src={photo} alt={name} width={100} height={100} />
      </div>
    </div>
  );

}

export default Card;