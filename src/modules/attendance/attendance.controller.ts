import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  ValidationPipe,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { CreateAttendanceDto } from './dto/create-attendance.dto';
import { GetAttendanceDto } from './dto/get-attendance.dto';
// import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Controller({ version: '1', path: 'attendance' })
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  @Post()
  async create(@Body() options: CreateAttendanceDto) {
    const attendance = await this.attendanceService.create(options);
    return { data: attendance };
  }

  @Get()
  async findAll(@Query(ValidationPipe) options: GetAttendanceDto) {
    const { attendances, count, meta } = await this.attendanceService.findAll(
      options,
    );
    return { data: attendances, count, meta };
  }
  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Query(ValidationPipe) options: GetAttendanceDto,
  ) {
    const { attendances, count, meta } = await this.attendanceService.findOne(
      id,
      options,
    );
    return { data: attendances, count, meta };
  }

  @Patch(':id')
  async update(@Param('id') id: string) {
    const attendance = await this.attendanceService.update(id);
    return { data: attendance };
  }
}
