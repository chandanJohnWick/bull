import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bullmq';
import { TicketProcessor } from './ticket.processor';
import { TicketController } from './ticket.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Ticket, TicketSchema } from './ticket.schema';
import { TicketService } from './ticket.service';


@Module({
  imports: [
    BullModule.registerQueue({
      name: 'ticket-queue',
    }),
     MongooseModule.forFeature([
      { name: Ticket.name, schema: TicketSchema },
    ]),

  ],
  controllers: [TicketController],
  providers: [TicketService,TicketProcessor],
})
export class TicketModule {}
