import { CreateServiceOrderDto } from './dto/create-service-order.dto';
import { UpdateServiceOrderDto } from './dto/update-service-order.dto';
export declare class ServiceOrdersService {
    create(createServiceOrderDto: CreateServiceOrderDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateServiceOrderDto: UpdateServiceOrderDto): string;
    remove(id: number): string;
}
