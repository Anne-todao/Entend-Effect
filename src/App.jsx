import styles from './App.module.css'
import { Separador } from './components/separador';
import { Exercicio1 } from './components/Exercicio1';
import { Exercicio2 } from './components/Exercicio2';
import { Exercicio3 } from './components/Exercicio3';

	function App() {

	return (
		<>

			<h1 className={styles.title}>UseEffect</h1>
			<br />
			<Separador />

			<h2 className={styles.subtitle}>Exercício 1</h2>
			<Exercicio1 />
			<Separador />


			<h2 className={styles.subtitle}>Exercício 2</h2>
			<Exercicio2 />
			<Separador />

			<h2 className={styles.subtitle}>Exercício 3</h2>
			<Exercicio3 />
			<Separador />

		</>
	)

}

export default App