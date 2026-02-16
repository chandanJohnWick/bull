import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket } from './ticket.schema';


@Processor('ticket-queue')

export class TicketProcessor extends WorkerHost {

    constructor(
    @InjectModel(Ticket.name)
    private readonly ticketModel: Model<Ticket>,
  ) {
    super();
  }

    async process (job :Job) {
        console.log('Processing ticket for:', job.data.name);

         // ✅ Save permanent data
    await this.ticketModel.create({
      name: job.data.name,
      status: 'completed',
    });

    return { saved: true };
    
    }
}