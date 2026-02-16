import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ticket } from './ticket.schema';
import { redisClient } from '../redis.provider';

@Injectable()
export class TicketService {
  constructor(
    @InjectModel(Ticket.name)
    private readonly ticketModel: Model<Ticket>,
  ) {}

  async getAllTickets() {
    const cacheKey = 'tickets:all';

    // 1️⃣ Check Redis first
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log('⚡ Data from Redis', JSON.parse(cachedData));
      return JSON.parse(cachedData);


    }

    // 2️⃣ If not in Redis → MongoDB
    console.log('🐢 Data from MongoDB');
    const tickets = await this.ticketModel.find().lean();

    // 3️⃣ Store in Redis (TTL 60 sec)
    await redisClient.set(
      cacheKey,
      JSON.stringify(tickets),
      { EX: 60 }, // TTL
    );

    console.log('Getting all tickets from MongoDB', tickets);

    return tickets;
  }
}
