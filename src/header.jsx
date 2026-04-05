import logo from "./assets/logo.png";

function Header(){
    return(
        <header>
            <img class="logo" src={logo} alt="Logo do sistema" width="120"/>
            <h2>Sistema de Cadastro</h2>
     
        </header>
    )
}

export default Header