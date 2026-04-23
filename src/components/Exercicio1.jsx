import { useState, useEffect} from 'react';
import styles from './Exercicio1.module.css';

export function Exercicio1() {
  const [contador, setContador] = useState(0);

  // Faça aqui o useEffect que roda apenas quando o componente "nasce"
useEffect(() => {
  alert ("Nasceu o componente");
}, []);


  // Faça aqui o useEffect que roda toda vez que o 'contador' muda

useEffect(() => {
  console.log("O contador mudou para: " + contador);
}, [contador]);

  return (
    <div className={styles.container}>
      <p >Contador: {contador}</p>
      <button className={styles.button} onClick={() => setContador (contador + 1)}>
        Incrementar
      </button>
    </div>
  );
}