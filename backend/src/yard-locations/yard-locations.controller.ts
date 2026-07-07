import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { YardLocationsService } from './yard-locations.service';
import { CreateYardLocationDto } from './dto/create-yard-location.dto';
import { UpdateYardLocationDto } from './dto/update-yard-location.dto';

@Controller('yard-locations')
export class YardLocationsController {
  constructor(private readonly yardLocationsService: YardLocationsService) {}

  @Post()
  create(@Body() createYardLocationDto: CreateYardLocationDto) {
    return this.yardLocationsService.create(createYardLocationDto);
  }

  @Get()
  findAll() {
    return this.yardLocationsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.yardLocationsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateYardLocationDto: UpdateYardLocationDto) {
    return this.yardLocationsService.update(+id, updateYardLocationDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.yardLocationsService.remove(+id);
  }
}
