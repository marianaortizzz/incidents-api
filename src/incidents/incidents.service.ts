import { Injectable } from '@nestjs/common';
import { EmailOptions } from 'src/core/models/email-options.model';
import { Incident } from 'src/core/models/incident.model';
import { EmailService } from 'src/email/email.service';

@Injectable()
export class IncidentsService {

    constructor(private readonly emailService : EmailService){}

    async createIncident(incident:Incident) : Promise<Boolean>{
        const options : EmailOptions = {
            to: "devjdfr@gmail.com",
            subject: incident.description,
            htmlBody: `<h1>${incident.description}</h1> PELIGRO!!!`
        };
        const result = await this.emailService.sendEmail(options);
        return result;
    }
}
