import myPhoto from "../../images/me.jpg";

export default function About() {
  return (
    <div className="about">
      <img src={myPhoto} alt="Author's photo" className="about__photo" />
      <h2 className="about__title">Sobre o autor</h2>
      <p className="about__description">
        Sou Osvaldo Brito, desenvolvedor web em formação pela TripleTen. Tenho
        grande interesse por tecnologia e busco unir lógica, design e boas
        práticas para criar aplicações completas e funcionais.
        <p />
        Trabalho com JavaScript, React, Node.js, Express, MongoDB, HTML, CSS e
        Git, desenvolvendo projetos de front-end e back-end, com foco em
        performance, responsividade e experiência do usuário.
        <p />
        Atualmente, busco evoluir como desenvolvedor full-stack, construir um
        portfólio sólido e atuar de forma remota com diversos projetos.
      </p>
    </div>
  );
}
