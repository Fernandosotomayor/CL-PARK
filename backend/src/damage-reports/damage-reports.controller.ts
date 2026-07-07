import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DamageReportsService } from './damage-reports.service';
import { CreateDamageReportDto } from './dto/create-damage-report.dto';
import { UpdateDamageReportDto } from './dto/update-damage-report.dto';

@Controller('damage-reports')
export class DamageReportsController {
  constructor(private readonly damageReportsService: DamageReportsService) {}

  @Post()
  create(@Body() createDamageReportDto: CreateDamageReportDto) {
    return this.damageReportsService.create(createDamageReportDto);
  }

  @Get()
  findAll() {
    return this.damageReportsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.damageReportsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDamageReportDto: UpdateDamageReportDto) {
    return this.damageReportsService.update(+id, updateDamageReportDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.damageReportsService.remove(+id);
  }
}
