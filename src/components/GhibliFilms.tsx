import styled from "styled-components";
import type { Film } from "../interfaces/Film.ts";

const AllFilmsDiv = styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    background: aliceblue;
`;

const SingleFilmDiv = styled.div<{ highlight: boolean }>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: ${(props) => (props.highlight ? "honeydew" : "darkslategray")};
    color: ${(props) => (props.highlight ? "darkslategray" : "mintcream")};
    border: 3px solid ${(props) => (props.highlight ? "mediumseagreen" : "navy")};
    font-family: "Poppins", sans-serif;
    text-align: center;
    border-radius: 12px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);

    img {
        width: 100%;
        height: auto;
        margin-top: 0.5rem;
        border: 2px solid ${(props) => (props.highlight ? "mediumseagreen" : "mintcream")};
    }

    h1 {
        font-size: 1.2rem;
        margin-bottom: 0.25rem;
    }

    p {
        margin: 0.25rem 0;
    }
`;

export default function GhibliFilms(props: { data: Film[] }) {
    return (
        <AllFilmsDiv>
            {props.data.map((film: Film) => {
                const score = Number(film.rt_score || "0");
                const highlight = score >= 90;
                const imgSrc = film.image || film.movie_banner;

                return (
                    <SingleFilmDiv key={film.id} highlight={highlight}>
                        <h1>{film.title}</h1>
                        <p>
                            {film.director} • {film.release_date}
                        </p>
                        <p>{score ? `Score: ${score}` : ""}</p>
                        {imgSrc ? (
                            <img src={imgSrc} alt={`poster/banner of ${film.title}`} />
                        ) : null}
                    </SingleFilmDiv>
                );
            })}
        </AllFilmsDiv>
    );
}
