import "./home.css"
import Cardapre from "../../componets/CardAprese/CardApresentacao"
import { Link } from "react-router-dom"

export default function Home(){
    return(
        <>
        <section className="hero">
  <div className="hero-content">
    <h1>EnemTrack</h1>
    <p>Organize seus estudos e resolva questões do ENEM com foco.</p>
    <Link to={"/videos"}><button>Começar agora</button></Link>
  </div>
</section>

<section className="cards-section">
      <Cardapre
        titulo="Diagnóstico ENEM"
        descricao="Descubra seus pontos fortes e fracos."
      />
      <Cardapre
        titulo="Trilha de Estudos"
        descricao="Estude com foco no que mais cai."
      />
      <Cardapre
        titulo="Simulados"
        descricao="Treine com questões no estilo ENEM."
      />
    </section>


        
        
        
        </>
    )
}