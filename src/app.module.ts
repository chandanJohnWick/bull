import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BullModule } from '@nestjs/bullmq';
import { TicketModule } from './ticket/ticket.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    // 🔥 THIS loads .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // ✅ MongoDB connection
    MongooseModule.forRoot(process.env.MONGO_URI!),

    // BullModule.forRoot({
    //   connection: {
    //     host: process.env.REDIS_HOST,
    //     port: Number(process.env.REDIS_PORT),
    //     username: process.env.REDIS_USERNAME,
    //     password: process.env.REDIS_PASSWORD,
    //   },
    // }),

    BullModule.forRoot({
      connection: {
        url: process.env.REDIS_URL,
      },
    }),

    TicketModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
