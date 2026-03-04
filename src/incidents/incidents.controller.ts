import { Body, Controller, Post } from '@nestjs/common';
import { IncidentsService } from './incidents.service';
import type { Incident } from 'src/core/models/incident.model';

@Controller('incidents')
export class IncidentsController {

    constructor(private readonly incidentService:IncidentsService){}

    @Post()
    async createIncident(@Body() incident: Incident){
        const result = this.incidentService.createIncident(incident);
        return result;
    }
}
