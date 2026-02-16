import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Ticket extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ default: 'completed' })
  status: string;
}

export const TicketSchema = SchemaFactory.createForClass(Ticket);
