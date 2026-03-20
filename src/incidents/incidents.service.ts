import { Injectable } from '@nestjs/common';
import { generate } from 'rxjs';
import { EmailOptions } from 'src/core/models/email-options.model';
import { Incident } from 'src/core/entities/incident.entity';
import { EmailService } from 'src/email/email.service';
import { generateIncidentEmailTemplate } from './templates/incident.template';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { IncidentCDto } from 'src/core/models/incident.model';

@Injectable()
export class IncidentsService {

    constructor(
        @InjectRepository(Incident)
        private readonly incidentsRepository : Repository<Incident>,
        private readonly emailService : EmailService
    ){}

    async findInRadius(lat: number, lon: number, radiusInMeters: number) : Promise<Incident[]>{
        try{
            //POSTGIS
            //SQL
            const result = await this.incidentsRepository.createQueryBuilder("incident").where(
                `ST_DWithin(
                incident.location::geography,
                ST_SetSRID(ST_MakePoint(:lon, :lat), 4326)::geography,
                :radiusInMeters
                )`, {lat, lon, radiusInMeters}
            ).getMany();
            return result;

        }catch(error){
            console.error("[IncidentsService] Error fetching incidents by radius:", error);
            return [];
        }
    }
    
    async createIncident(incident:IncidentCDto) : Promise<Boolean>{
        const newIncident = this.incidentsRepository.create({
            title: incident.title,
            description: incident.description,
            type: incident.type,
            location: {
                type: "Point",
                coordinates: [incident.lon, incident.lat]
            }
        });
        const generatedIncident = await this.incidentsRepository.save(newIncident);
        const template = generateIncidentEmailTemplate(incident);

        const options : EmailOptions = {
            to: "marianaortizze@gmail.com",
            subject: incident.title,
            htmlBody: template
        };
        const result = await this.emailService.sendEmail(options);
        return result;
    }

    async findAll() : Promise<Incident[]>{
        try{
            console.log("[IncidentsService] Fetching all incidents...");
            const result = await this.incidentsRepository.find();
            console.log(`[IncidentsService] Found ${result.length} incidents.`);
            return result;
        }catch(error){
            console.error("[IncidentsService] Error fetching incidents:", error);
            console.error(error);
            return [];
        }
    }
}
