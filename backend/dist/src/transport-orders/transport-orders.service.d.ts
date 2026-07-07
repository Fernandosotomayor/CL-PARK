import { CreateTransportOrderDto } from './dto/create-transport-order.dto';
import { UpdateTransportOrderDto } from './dto/update-transport-order.dto';
export declare class TransportOrdersService {
    create(createTransportOrderDto: CreateTransportOrderDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateTransportOrderDto: UpdateTransportOrderDto): string;
    remove(id: number): string;
}
