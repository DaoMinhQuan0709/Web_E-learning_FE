import './NavBar.scss';

function Navbar (){
    return (
        <>
            <navbar className="navbar">
      <div className="navbar__logo">
        <img
          src="https://codelearn.io/Upload/Marketing/logo-codelearn.png"
          alt="Logo"
          className="navbar__logo-img"
        />
      </div>

      <nav className="navbar__nav">
        <a href="#" className="navbar__nav-link navbar__nav-link--active">
          Học tập
        </a>
        <a href="#" className="navbar__nav-link">Luyện tập</a>
        <a href="#" className="navbar__nav-link">Thi đấu</a>
        <a href="#" className="navbar__nav-link">Thử thách</a>
        <a href="#" className="navbar__nav-link">Xếp hạng</a>
      </nav>

      <div className="navbar__actions">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/2/21/Flag_of_Vietnam.svg"
          alt="VN"
          className="navbar__flag"
        />
        <a href="#" className="navbar__btn navbar__btn--login">Đăng nhập</a>
        <a href="#" className="navbar__btn navbar__btn--register">Đăng ký</a>
      </div>
    </navbar>
        </>
    );
}

export default Navbar;