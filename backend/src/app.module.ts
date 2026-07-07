import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VehiclesModule } from './vehicles/vehicles.module';
import { YardLocationsModule } from './yard-locations/yard-locations.module';
import { DamageReportsModule } from './damage-reports/damage-reports.module';
import { ServiceOrdersModule } from './service-orders/service-orders.module';
import { TransportOrdersModule } from './transport-orders/transport-orders.module';

@Module({
  imports: [VehiclesModule, YardLocationsModule, DamageReportsModule, ServiceOrdersModule, TransportOrdersModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
