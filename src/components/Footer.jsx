import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 text-center text-md-start mb-3 mb-md-0">
            <img
              src="/images/logo-2.png"
              alt="Logo Suculentas"
              width="200"
              height="auto"
              className="me-2"
            />
          </div>
          <div className="col-md-8 text-center text-md-end">
            <p className="mb-1">
              <strong>Dirección : </strong> info@suculentas.cl
            </p>
            <p className="mb-1">
              <strong>Telefono : </strong> +56 9 4428 4158
            </p>
            <p className="mb-0">
              <strong>Oficina : </strong> Los Talaveras 45, Ñuñoa, Santiago
            </p>
          </div>
        </div>
        <hr className="my-3 bg-secondary" />
        <div className="text-center">
          <small>© {new Date().getFullYear()} React - Coder - Proyecto Suculentas. Todos los derechos reservados.</small>
        </div>
      </div>
    </footer>
  );
};

export default Footer;