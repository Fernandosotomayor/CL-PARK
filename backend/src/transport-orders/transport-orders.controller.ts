import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TransportOrdersService } from './transport-orders.service';
import { CreateTransportOrderDto } from './dto/create-transport-order.dto';
import { UpdateTransportOrderDto } from './dto/update-transport-order.dto';

@Controller('transport-orders')
export class TransportOrdersController {
  constructor(private readonly transportOrdersService: TransportOrdersService) {}

  @Post()
  create(@Body() createTransportOrderDto: CreateTransportOrderDto) {
    return this.transportOrdersService.create(createTransportOrderDto);
  }

  @Get()
  findAll() {
    return this.transportOrdersService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.transportOrdersService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateTransportOrderDto: UpdateTransportOrderDto) {
    return this.transportOrdersService.update(+id, updateTransportOrderDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.transportOrdersService.remove(+id);
  }
}
