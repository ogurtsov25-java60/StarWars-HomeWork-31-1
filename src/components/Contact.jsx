import {useEffect, useState} from "react";
import {base_url, period_month} from "../utils/constants.js";
import Form from "./ui/Form.jsx";

const Contact = () => {
    const [planets, setPlanets] = useState(()=>{
        const planets = JSON.parse(localStorage.getItem('planets'));
        return(planets && ((Date.now() - planets.time) < period_month))?planets.payload:null
    });

    async function getPlanets() {
        const res = await fetch(`${base_url}/v1/planets`);
        const data = await res.json();
        const planets = data.map(item => item.name);
        setPlanets(planets);
        localStorage.setItem('planets', JSON.stringify({
            payload: planets,
            time: Date.now()
        }));
    }

    useEffect(() => {
        if (!planets)  {
            getPlanets().then(() => console.log('Planets were loaded'));
        }
    }, [planets])

    return (
        <Form>{planets || []}</Form>
    )
}

export default Contact;