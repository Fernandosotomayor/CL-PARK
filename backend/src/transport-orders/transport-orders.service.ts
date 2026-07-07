import { Injectable } from '@nestjs/common';
import { CreateTransportOrderDto } from './dto/create-transport-order.dto';
import { UpdateTransportOrderDto } from './dto/update-transport-order.dto';

@Injectable()
export class TransportOrdersService {
  create(createTransportOrderDto: CreateTransportOrderDto) {
    return 'This action adds a new transportOrder';
  }

  findAll() {
    return `This action returns all transportOrders`;
  }

  findOne(id: number) {
    return `This action returns a #${id} transportOrder`;
  }

  update(id: number, updateTransportOrderDto: UpdateTransportOrderDto) {
    return `This action updates a #${id} transportOrder`;
  }

  remove(id: number) {
    return `This action removes a #${id} transportOrder`;
  }
}
