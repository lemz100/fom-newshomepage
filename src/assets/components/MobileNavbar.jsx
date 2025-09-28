import logo from '@/assets/images/logo.svg';
import menuImg from '@/assets/images/icon-menu.svg';
import styles from '@/assets/components/styles/Navbar.module.css';

function MobileNavbar({ handleDropdown }) {

  return (
    <header className={styles.mobile}>
      <img src={logo} alt="logo" className={styles.logo} />
      <img src={menuImg} alt="menu closed" onClick={handleDropdown}/>
    </header>
  );
}

export default MobileNavbar
