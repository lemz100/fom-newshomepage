import logo from '@/assets/images/logo.svg';
import styles from '@/assets/components/styles/Navbar.module.css';

function Navbar() {

  return (
    <header className={styles.desktop}>
        <img src={logo} alt="logo" className={styles.logo} />
        <nav className={styles.navbar}>
            <p className='tp6'>Home</p>
            <p className='tp6'>New</p>
            <p className="tp6">Popular</p>
            <p className="tp6">Trending</p>
            <p className="tp6">Categories</p>
        </nav>
    </header>
  );
}

export default Navbar
