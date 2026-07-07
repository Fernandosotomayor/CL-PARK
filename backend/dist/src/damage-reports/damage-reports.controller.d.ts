import { DamageReportsService } from './damage-reports.service';
import { CreateDamageReportDto } from './dto/create-damage-report.dto';
import { UpdateDamageReportDto } from './dto/update-damage-report.dto';
export declare class DamageReportsController {
    private readonly damageReportsService;
    constructor(damageReportsService: DamageReportsService);
    create(createDamageReportDto: CreateDamageReportDto): string;
    findAll(): string;
    findOne(id: string): string;
    update(id: string, updateDamageReportDto: UpdateDamageReportDto): string;
    remove(id: string): string;
}
