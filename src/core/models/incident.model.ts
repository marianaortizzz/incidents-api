import { IncidentType } from "../enums/incident-type.enum";

export interface Incident{
    lat: number;
    lon: number;
    description: string;
    type : IncidentType;
}