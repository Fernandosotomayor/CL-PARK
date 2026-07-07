import { Module } from '@nestjs/common';
import { DamageReportsService } from './damage-reports.service';
import { DamageReportsController } from './damage-reports.controller';

@Module({
  controllers: [DamageReportsController],
  providers: [DamageReportsService],
})
export class DamageReportsModule {}
