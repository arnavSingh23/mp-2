import styled from "styled-components";
import { useEffect, useState } from "react";
import GhibliFilms from "./components/GhibliFilms";
import type { Film } from "./interfaces/Film.ts";

const ParentDiv = styled.div`
    width: 80vw;
    margin: auto;
    background: azure;
    border-radius: 16px;
    overflow: hidden;
    border: 5px navy solid;
`;

export default function App() {
    const [data, setData] = useState<Film[]>([]);

    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://ghibliapi.vercel.app/films");
            const results: Film[] = await rawData.json();
            setData(results);
        }
        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was the error: " + e));
    }, [data.length]);

    return (
        <ParentDiv>
            <GhibliFilms data={data} />
        </ParentDiv>
    );
}
