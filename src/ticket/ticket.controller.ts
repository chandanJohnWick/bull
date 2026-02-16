import { Controller, Post, Body, Get } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { TicketService } from './ticket.service';

@Controller('ticket')
export class TicketController {
  constructor(
    @InjectQueue('ticket-queue')
    private readonly ticketQueue: Queue,
    private readonly ticketService: TicketService,
  ) {}


  @Get()
  async getAllTickets() {
    return this.ticketService.getAllTickets();
  }

  @Post()
  async createTicket(@Body() body: { name: string }) {
    await this.ticketQueue.add('ticket-job', {
      name: body.name,
    });

    return {
      message: 'you are added in line',
      name: body.name,
    };
  }
}
