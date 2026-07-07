import { YardLocationsService } from './yard-locations.service';
import { CreateYardLocationDto } from './dto/create-yard-location.dto';
import { UpdateYardLocationDto } from './dto/update-yard-location.dto';
export declare class YardLocationsController {
    private readonly yardLocationsService;
    constructor(yardLocationsService: YardLocationsService);
    create(createYardLocationDto: CreateYardLocationDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateYardLocationDto: UpdateYardLocationDto): string;
    remove(id: string): string;
}
