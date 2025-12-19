import { IsArray, IsJSON, IsString } from 'class-validator';
import { Resource } from 'src/common/resource';
import { Attendance } from 'src/modules/attendance/entities/attendance.entity';
import { Staff } from 'src/modules/staff/entities/staff.entity';

export class AttendanceDto extends Resource {
  @IsString()
  username: string;

  @IsString()
  staffId: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  fullName: string;

  @IsString()
  email: string;

  @IsJSON()
  attendances: Attendance[];

  constructor(partial: Partial<Staff>) {
    super();
    this.fullName = partial?.firstName + ' ' + partial?.lastName;
    Object.assign(this, partial);
  }
}
