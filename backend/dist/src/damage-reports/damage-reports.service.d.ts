import { CreateDamageReportDto } from './dto/create-damage-report.dto';
import { UpdateDamageReportDto } from './dto/update-damage-report.dto';
export declare class DamageReportsService {
    create(createDamageReportDto: CreateDamageReportDto): string;
    findAll(): string;
    findOne(id: number): string;
    update(id: number, updateDamageReportDto: UpdateDamageReportDto): string;
    remove(id: number): string;
}
