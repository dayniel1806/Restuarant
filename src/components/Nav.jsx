import './Nav.css';
const Nav = () => {
  return (
        <>
            <header>
      <div class="logoArea">
        <a href="/"> 
        <h2 class="LogoName">The Naija Kitchen</h2>
        </a>
      </div>

      <nav class="nav">
        <a href="/">Home</a>

        <div class="dropdown">
          <a href="/menu">Menu ▾</a>
          <div class="dropdown-content">
            <a href="/menu#intercontinental">Intercontinental</a>
            <a href="/menu#local-dishes">Local Dishes</a>
            <a href="/menu#breakfast">Breakfast</a>
            <a href="/menu#beverages">Beverages</a>
          </div>
        </div>

        <a href="/Order">Order </a>
        <a href="/reservations"> Reserves </a>
      </nav>
    </header>
    </>
    )
}

export default Nav