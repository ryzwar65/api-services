import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Staff } from '../modules/staff/entities/staff.entity';
import { SeederService } from './seeder.service';
import { StaffSeeder } from './staff/staff.seeder';

@Module({
  imports: [TypeOrmModule.forFeature([Staff])],
  providers: [SeederService, StaffSeeder],
  exports: [SeederService],
})
export class SeederModule {}
