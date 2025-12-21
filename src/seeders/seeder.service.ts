import { Injectable, Logger } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Staff } from '../modules/staff/entities/staff.entity';
import { StaffSeeder } from './staff/staff.seeder';

@Injectable()
export class SeederService {
  private readonly logger = new Logger(SeederService.name);

  constructor(
    @InjectDataSource()
    private dataSource: DataSource,
    private readonly staffSeeder: StaffSeeder,
  ) {}

  async seed() {
    try {
      this.logger.log('🌱 Starting database seeding...');

      // Cek apakah sudah ada data
      const staffCount = await this.dataSource.getRepository(Staff).count();

      if (staffCount > 0) {
        this.logger.warn('⚠️  Database already has data. Skipping seeding...');
        return;
      }

      // Jalankan staff seeder
      await this.staffSeeder.run();

      this.logger.log('✅ Database seeding completed!');
    } catch (error) {
      this.logger.error('❌ Database seeding failed:', error);
      throw error;
    }
  }

  async seedForce() {
    try {
      this.logger.warn('⚠️  Force seeding - clearing existing data...');

      // Clear existing data
      await this.dataSource.query(`
        TRUNCATE TABLE
          "attendance",
          "staff"
        RESTART IDENTITY
        CASCADE
      `);

      // Jalankan seeder
      await this.staffSeeder.run();

      this.logger.log('✅ Force seeding completed!');
    } catch (error) {
      this.logger.error('❌ Force seeding failed:', error);
      throw error;
    }
  }

  async seedDevelopment() {
    // Hanya di development
    if (process.env.NODE_ENV !== 'development') {
      this.logger.warn(
        '⛔ Development seeding only available in development environment',
      );
      return;
    }

    try {
      this.logger.log('🔧 Seeding development data...');

      // Tambahkan data dummy untuk development
      await this.staffSeeder.run();

      this.logger.log('✅ Development seeding completed!');
    } catch (error) {
      this.logger.error('❌ Development seeding failed:', error);
    }
  }
}
