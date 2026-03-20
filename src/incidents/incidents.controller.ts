import { Body, Controller, Post, Get,Query, ParseFloatPipe } from '@nestjs/common';
import { IncidentsService } from './incidents.service';
import type { IncidentCDto } from 'src/core/models/incident.model';

@Controller('incidents')
export class IncidentsController {

    constructor(private readonly incidentService:IncidentsService){}
    @Get()
    async findAllIncidents(){
        console.log("[IncidentsController] Received request to fetch all incidents.");
        const result = await this.incidentService.findAll();
        console.log(`[IncidentsController] Returning ${result.length} incidents.`);
        return result;
    }

    @Get('search/radius')
    async findIncidentByRadius(
        @Query('lat', ParseFloatPipe) lat: number, 
        @Query("lon", ParseFloatPipe) lon: number, 
        @Query("radiusInMeters", ParseFloatPipe) radiusInMeters: number
    ){

        console.log(`[IncidentsController] Received request to fetch incidents by radius: ${radiusInMeters}.`);
        const result = await this.incidentService.findInRadius(lat, lon, radiusInMeters);
        console.log(`[IncidentsController] Returning ${result.length} incidents.`);
        return result;
    }

    @Post()
    async createIncident(@Body() incident: IncidentCDto){
        console.log("[IncidentsController] Received request to create incident.");
        const result = await this.incidentService.createIncident(incident);
        console.log("[IncidentsController] Incident created successfully.");
        return result;
    }
}
