import { PartialType } from '@nestjs/swagger';
import { CreateYardLocationDto } from './create-yard-location.dto';

export class UpdateYardLocationDto extends PartialType(CreateYardLocationDto) {}
