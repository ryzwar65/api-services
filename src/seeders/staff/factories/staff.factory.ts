import { Factory } from '@concepta/typeorm-seeding';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';
import { Staff } from '../../../modules/staff/entities/staff.entity';

export class StaffFactory extends Factory<Staff> {
  protected async entity(entity?: Staff): Promise<Staff> {
    const staff = entity ?? new Staff();
    staff.staffId =
      new Date().getFullYear().toString() +
      Math.floor(1000 + Math.random() * 9000).toString();
    staff.firstName = faker.name.firstName();
    staff.lastName = faker.name.lastName();
    staff.email = faker.internet.email(staff.firstName, staff.lastName);
    staff.username = faker.internet.userName(staff.firstName, staff.lastName);
    const salt = await bcrypt.genSalt(15);
    staff.passwordHash = await bcrypt.hash('Password@123', salt);
    return staff;
  }
}
