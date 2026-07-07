import { CreateYardLocationDto } from './dto/create-yard-location.dto';
import { UpdateYardLocationDto } from './dto/update-yard-location.dto';
export declare class YardLocationsService {
    create(createYardLocationDto: CreateYardLocationDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateYardLocationDto: UpdateYardLocationDto): string;
    remove(id: number): string;
}
