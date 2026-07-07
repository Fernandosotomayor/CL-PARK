import { TransportOrdersService } from './transport-orders.service';
import { CreateTransportOrderDto } from './dto/create-transport-order.dto';
import { UpdateTransportOrderDto } from './dto/update-transport-order.dto';
export declare class TransportOrdersController {
    private readonly transportOrdersService;
    constructor(transportOrdersService: TransportOrdersService);
    create(createTransportOrderDto: CreateTransportOrderDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateTransportOrderDto: UpdateTransportOrderDto): string;
    remove(id: string): string;
}
