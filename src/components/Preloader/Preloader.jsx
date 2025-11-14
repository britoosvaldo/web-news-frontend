import notFoundImg from "../../images/not-found.png";

export default function Preloader({ notFound = false }) {
  return (
    <section className="preloader" aria-live="polite" aria-busy={!notFound}>
      {!notFound ? (
        <>
          <div className="preloader__spinner" />
          <p className="preloader__text">Procurando notícias...</p>
        </>
      ) : (
        <div className="preloader__notfound">
          <div className="preloader__icon" aria-hidden="true">
            <img
              src={notFoundImg}
              alt="Nada encontrado"
              className="preloader__notfound-img"
            />
          </div>
          <h3 className="preloader__title">Nada encontrado</h3>
          <p className="preloader__subtitle">
            Desculpe, mas nada corresponde aos seus termos de pesquisa.
          </p>
        </div>
      )}
    </section>
  );
}
