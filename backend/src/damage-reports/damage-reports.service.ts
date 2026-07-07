import { Injectable } from '@nestjs/common';
import { CreateDamageReportDto } from './dto/create-damage-report.dto';
import { UpdateDamageReportDto } from './dto/update-damage-report.dto';

@Injectable()
export class DamageReportsService {
  create(createDamageReportDto: CreateDamageReportDto) {
    return 'This action adds a new damageReport';
  }

  findAll() {
    return `This action returns all damageReports`;
  }

  findOne(id: number) {
    return `This action returns a #${id} damageReport`;
  }

  update(id: number, updateDamageReportDto: UpdateDamageReportDto) {
    return `This action updates a #${id} damageReport`;
  }

  remove(id: number) {
    return `This action removes a #${id} damageReport`;
  }
}
