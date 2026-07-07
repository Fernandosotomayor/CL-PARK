import { Module } from '@nestjs/common';
import { YardLocationsService } from './yard-locations.service';
import { YardLocationsController } from './yard-locations.controller';

@Module({
  controllers: [YardLocationsController],
  providers: [YardLocationsService],
})
export class YardLocationsModule {}
