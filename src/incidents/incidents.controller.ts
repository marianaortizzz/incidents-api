import { Body, Controller, Post, Get,Query, ParseFloatPipe } from '@nestjs/common';
import { IncidentsService } from './incidents.service';
import type { IncidentCDto } from 'src/core/models/incident.model';
import { logger } from 'src/config/logger';


@Controller('incidents')
export class IncidentsController {

    constructor(private readonly incidentService:IncidentsService){}
    @Get()
    async findAllIncidents(){
        logger.info("[IncidentsController] Received request to fetch all incidents.");
        const result = await this.incidentService.findAll();
        logger.info(`[IncidentsController] Returning ${result.length} incidents.`);
        return result;
    }

    @Get('search/radius')
    async findIncidentByRadius(
        @Query('lat', ParseFloatPipe) lat: number, 
        @Query("lon", ParseFloatPipe) lon: number, 
        @Query("radiusInMeters", ParseFloatPipe) radiusInMeters: number
    ){

        logger.info(`[IncidentsController] Received request to fetch incidents by radius: ${radiusInMeters}.`);
        const result = await this.incidentService.findInRadius(lat, lon, radiusInMeters);
        logger.info(`[IncidentsController] Returning ${result.length} incidents.`);
        return result;
    }

    @Post()
    async createIncident(@Body() incident: IncidentCDto){
        logger.info("[IncidentsController] Received request to create incident.");
        const result = await this.incidentService.createIncident(incident);
        logger.info("[IncidentsController] Incident created successfully.");
        return result;
    }
}
