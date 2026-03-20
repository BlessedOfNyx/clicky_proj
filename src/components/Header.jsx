
import styles from "./Header.module.css"
import { Link } from 'react-router-dom';
import RacImg from '../assets/Raccoon.png';

const HeaderPage = () => {


  return (
    <div>
      <header className={styles.nav_bar}>
		<div></div>
        <div className={styles.logo}>
          <img src={RacImg} alt="Site logo" width={100} height={100}/>
        </div>

        <nav className={styles.nav_links}>
          <Link to="/">
            <button className={styles.nav_item}>Trash Panda Simulator</button>
          </Link>
          
          <Link to="/Contact">
            <button className={styles.nav_item}>Contact</button>
          </Link>
        </nav>
		<div></div>
      </header>
    </div>
  );
};

export default HeaderPage;