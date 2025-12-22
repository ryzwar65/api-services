import { Injectable } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { Attendance } from './entities/attendance.entity';
import { Between, FindOneOptions, FindOptionsWhere } from 'typeorm';
import {
  AttendanceInAlreadyExistsError,
  AttendanceOutAlreadyExistsError,
  NoAttendanceFoundError,
  NoStaffFoundError,
} from 'src/errors/ResourceError';
import { GetAttendanceDto } from './dto/get-attendance.dto';
import { PageMetaDto } from 'src/common/dto/page-meta.dto';
import { AttendanceDto } from './dto/attendance.dto';
import { Staff } from '../staff/entities/staff.entity';
import { getEndOfDay, getStartOfDay } from 'src/helpers/date-utils';

@Injectable()
export class AttendanceService {
  private async checkAttendance(options: {
    staffId?: string;
    typeAttendance: string;
  }) {
    const whereFilters: FindOptionsWhere<Attendance> = {};
    whereFilters.staff = { id: options.staffId };

    if (options.typeAttendance == 'IN') {
      whereFilters.dateIn = Between(
        getStartOfDay(new Date()),
        getEndOfDay(new Date()),
      ) as any;
    }
    if (options.typeAttendance == 'OUT') {
      whereFilters.dateOut = Between(
        getStartOfDay(new Date()),
        getEndOfDay(new Date()),
      ) as any;
    }
    const attendance = await Attendance.findOne({
      where: whereFilters,
      relations: ['staff'],
    });
    if (attendance && attendance.dateIn && options.typeAttendance == 'IN')
      AttendanceInAlreadyExistsError();
    else if (
      attendance &&
      attendance.dateOut &&
      options.typeAttendance == 'OUT'
    )
      AttendanceOutAlreadyExistsError();
    return true;
  }

  async create(options: CreateAttendanceDto): Promise<AttendanceDto> {
    // Check for existing attendance record
    await this.checkAttendance({
      staffId: options.staffId,
      typeAttendance: 'IN',
    });
    const attendance = new Attendance();
    attendance.staff = { id: options.staffId } as Staff;
    const dateIn = new Date();
    attendance.dateIn = dateIn as any;
    await attendance.save();
    const attendanceCreated = await Staff.findOne({
      where: { attendances: { id: attendance.id } },
      relations: ['attendances'],
    });
    return new AttendanceDto(attendanceCreated);
  }

  async findAll(options: GetAttendanceDto): Promise<{
    attendances: AttendanceDto[];
    count: number;
    meta: PageMetaDto;
  }> {
    const whereFilters: FindOptionsWhere<Staff> = {};
    if (options.staffId) whereFilters.id = options.staffId;
    if (options.dateIn) {
      const dateIn = new Date(options.dateIn);
      if (!whereFilters.attendances) {
        whereFilters.attendances = {};
      }
      (whereFilters.attendances as FindOptionsWhere<Attendance>).dateIn =
        Between(getStartOfDay(dateIn), getEndOfDay(dateIn)) as any;
    }
    if (options.dateOut) {
      const dateOut = new Date(options.dateOut);
      if (!whereFilters.attendances) {
        whereFilters.attendances = {};
      }
      (whereFilters.attendances as FindOptionsWhere<Attendance>).dateOut =
        Between(getStartOfDay(dateOut), getEndOfDay(dateOut)) as any;
    }
    const [attendances, count] = await Staff.findAndCount({
      where: whereFilters,
      take: options.pageSize,
      skip: options.page * options.pageSize,
      relations: ['attendances'],
    });
    const meta = new PageMetaDto({
      itemCount: count,
      pageOptionsDto: options,
    });
    const attendanceMap = attendances.map(
      (attendance) => new AttendanceDto(attendance),
    );
    return { attendances: attendanceMap, count, meta };
  }

  async findOne(
    id: string,
    options: GetAttendanceDto,
  ): Promise<{ attendances: Attendance[]; count: number; meta: PageMetaDto }> {
    const whereFilters: FindOptionsWhere<Attendance> = {};
    if (options.dateIn) {
      const dateIn = new Date(options.dateIn);
      (whereFilters as FindOptionsWhere<Attendance>).dateIn = Between(
        getStartOfDay(dateIn),
        getEndOfDay(dateIn),
      ) as any;
    }
    if (options.dateOut) {
      const dateOut = new Date(options.dateOut);
      (whereFilters as FindOptionsWhere<Attendance>).dateOut = Between(
        getStartOfDay(dateOut),
        getEndOfDay(dateOut),
      ) as any;
    }
    if (!whereFilters.staff) {
      whereFilters.staff = {};
    }
    (whereFilters.staff as FindOptionsWhere<Staff>).id = id;
    const [attendances, count] = await Attendance.findAndCount({
      where: whereFilters,
      relations: ['staff'],
    });

    const meta = new PageMetaDto({
      itemCount: count,
      pageOptionsDto: options,
    });

    return { attendances, count, meta };
  }

  async update(id: string): Promise<AttendanceDto> {
    const whereFilter: FindOptionsWhere<Attendance> = {};
    whereFilter.id = id;
    const attendance = await Attendance.findOne({
      where: { staff: whereFilter },
    });
    await this.checkAttendance({
      staffId: id,
      typeAttendance: 'OUT',
    });
    if (!attendance) NoAttendanceFoundError();
    const dateOut = new Date();
    attendance.dateOut = dateOut as any;
    await attendance.save();
    const staffAttendance = await Staff.findOne({
      where: { attendances: { id: attendance.id } },
      relations: ['attendances'],
    });
    return new AttendanceDto(staffAttendance);
  }
}
