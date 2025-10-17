import { Link } from 'react-router-dom';
import { supabase } from "../../Supabase/Cliente";
import {Icono}from './icono';

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid navBar">
        <Link className="navbar-brand" to="/"><img src="/magnexlog.png" alt="Descripción" className='imgLogo'/></Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarText">
          <ul className="navbar-nav me-right mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/interes">Formulario de C.Interes</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/info">Formulario</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/final">PDF</Link>
            </li>
          </ul>
                      <li className="nav-item ms-auto">
              <a className="nav-link" href="#!" onClick={async () => await supabase.auth.signOut()}>
                <Icono />Salir
              </a>
            </li>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
