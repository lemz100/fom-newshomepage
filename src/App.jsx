import './App.css';
import { useState } from 'react';
import Button from './assets/components/Button';
import MobileNavbar from './assets/components/MobileNavbar';
import Navbar from './assets/components/Navbar';
import Articles from './assets/components/Articles';
import ArticleCard from './assets/components/ArticleCard';
import Dropdown from './assets/components/Dropdown';
import imgMobile from './assets/images/image-web-3-mobile.jpg';
import imgDesktop from './assets/images/image-web-3-desktop.jpg';

function App() {
  const [dropped, setDropped] = useState(false);

  function handleDropdown() {
    setDropped(prev => !prev);
  }

  return (
    <>
    <Dropdown dropped={dropped} handleDropdown={handleDropdown} />
    <div className={`overlay ${dropped ? "visible" : ""}`}></div>
    <MobileNavbar handleDropdown={handleDropdown} />
    <Navbar />
    <section className="article-container">
      <picture>
        <source media="(min-width: 768px)" srcset={imgDesktop} />
        <img className='hero-img'  src={imgMobile} alt="hero image" />
      </picture>
      <article className="text">
        <p className="title tp2">The Bright Future of Web 3.0?</p>
        <p className="desc tp6">We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?</p>
        <Button />
      </article>
    </section>
    <ArticleCard />
    <Articles />
    </>
  );
}

export default App
