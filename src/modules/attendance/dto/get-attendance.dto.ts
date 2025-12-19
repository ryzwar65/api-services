import { IsISO8601, IsOptional, IsString } from 'class-validator';
import { PageOptionsDto } from '../../../common/dto/page-options.dto';

export class GetAttendanceDto extends PageOptionsDto {
  @IsOptional()
  @IsString()
  staffId?: string;

  @IsOptional()
  @IsISO8601()
  dateIn?: Date;

  @IsOptional()
  @IsISO8601()
  dateOut?: Date;
}
