import { Injectable } from '@nestjs/common';
import { CreateYardLocationDto } from './dto/create-yard-location.dto';
import { UpdateYardLocationDto } from './dto/update-yard-location.dto';

@Injectable()
export class YardLocationsService {
  create(createYardLocationDto: CreateYardLocationDto) {
    return 'This action adds a new yardLocation';
  }

  findAll() {
    return `This action returns all yardLocations`;
  }

  findOne(id: number) {
    return `This action returns a #${id} yardLocation`;
  }

  update(id: number, updateYardLocationDto: UpdateYardLocationDto) {
    return `This action updates a #${id} yardLocation`;
  }

  remove(id: number) {
    return `This action removes a #${id} yardLocation`;
  }
}
