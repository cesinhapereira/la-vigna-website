import { useState } from 'react';
import '../styles/Navbar.css';

function Navbar() {

    // No celular, o menu abre e fecha pelo botão "hambúrguer"
    const [menuAberto, setMenuAberto] = useState(false);
    const fecharMenu = () => setMenuAberto(false);

    return (

        <nav className="navbar">

            <h1 className="logo">
                <img src="/la-vigna-logo.svg" alt="La Vigna" className="logo-img" />
            </h1>

            <button
                className={`menu-toggle ${menuAberto ? 'aberto' : ''}`}
                onClick={() => setMenuAberto(!menuAberto)}
                aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
                aria-expanded={menuAberto}
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

            <ul className={menuAberto ? 'aberto' : ''}>

                <li><a href="#sobre" onClick={fecharMenu}><i>Sobre</i></a></li>

                <li><a href="#menu" onClick={fecharMenu}><i>Menu</i></a></li>

                <li><a href="#vinhos" onClick={fecharMenu}><i>Vinhos</i></a></li>

                <li><a href="#contato" onClick={fecharMenu}><i>Contato</i></a></li>

            </ul>

        </nav>

    );

}

export default Navbar;
