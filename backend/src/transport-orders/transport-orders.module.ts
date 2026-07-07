import { Module } from '@nestjs/common';
import { TransportOrdersService } from './transport-orders.service';
import { TransportOrdersController } from './transport-orders.controller';

@Module({
  controllers: [TransportOrdersController],
  providers: [TransportOrdersService],
})
export class TransportOrdersModule {}
