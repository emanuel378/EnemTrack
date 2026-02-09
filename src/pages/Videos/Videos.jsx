import videos from "../../data/videos";
import "./Videos.css";

export default function Video() {
  return (
    <div>
      <h1>Vídeos de Aula</h1>

      <div className="videoenem">
        {videos.map((video) => (
          <div className="cardVideo" key={video.id}>
            <h2>{video.titulo}</h2>
          

            <iframe
              src={`https://www.youtube.com/embed/${video.idYoutube}`}
              title={video.titulo}
              allowFullScreen
            ></iframe>
              <p><span>Materia:</span> {video.materia}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
