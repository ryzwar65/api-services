import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { Staff } from '../../modules/staff/entities/staff.entity';
import { faker } from '@faker-js/faker';

@Injectable()
export class StaffSeeder {
  constructor(@InjectDataSource() private dataSource: DataSource) {}

  async run(): Promise<void> {
    console.log('🌱 Seeding staff data...');

    try {
      const staffRepository = this.dataSource.getRepository(Staff);
      // Cek jika sudah ada data
      const existingCount = await staffRepository.count();
      if (existingCount > 0) {
        console.log('⚠️  Staff data already exists. Skipping...');
        return;
      }
      // Create 3 staff members
      const staffMembers: Staff[] = [];
      for (let i = 0; i < 3; i++) {
        const firstName = faker.name.firstName();
        const lastName = faker.name.lastName();
        const staff = new Staff();
        staff.staffId =
          new Date().getFullYear().toString() +
          Math.floor(1000 + Math.random() * 9000).toString();
        staff.firstName = firstName;
        staff.lastName = lastName;
        staff.email = faker.internet.email(firstName, lastName );
        staff.username = faker.internet.userName(firstName, lastName );
        staff.passwordHash = 'Password@123';

        staffMembers.push(staff);
      }

      await staffRepository.save(staffMembers);
      console.log('✅ Staff seeded successfully');
    } catch (error) {
      console.error('❌ Staff seeding failed:', error);
      throw error;
    }
  }
}
