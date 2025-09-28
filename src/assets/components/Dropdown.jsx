import close from '@/assets/images/icon-menu-close.svg';

function Dropdown({ dropped, handleDropdown }) {

  return (
    <div className={`dropdown ${dropped ? "visible" : ""}`}>
        <div className="contents">
            <img src={close} alt="close-button" onClick={handleDropdown} />
            <span className="menu-list">
                <p>Home</p>
                <p>New</p>
                <p>Popular</p>
                <p>Trending</p>
                <p>Categories</p>
            </span>
        </div>
    </div>
  );
}

export default Dropdown
