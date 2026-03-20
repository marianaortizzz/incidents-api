import { IncidentCDto } from "src/core/models/incident.model";
import { generateMapboxStaticImage } from "../utils/utils";


export const generateIncidentEmailTemplate = (incident : IncidentCDto) : string =>{
    const imageUrl = generateMapboxStaticImage(incident.lat, incident.lon);
    return  `
        <style>
        </style>
        <h1>${incident.title}</h1>
        <h2>${incident.description}</h2>
        <img 
            style="width: 100%; height: auto;"
            width="500"
            src="${imageUrl}"
        />
        <p>Latitud: ${incident.lat}</p>
        <p>Longitud: ${incident.lon}</p>
    `;
}