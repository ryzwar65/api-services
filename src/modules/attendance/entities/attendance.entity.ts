import { Column, Entity, ManyToOne } from 'typeorm';
import { BaseEntityWithUUID } from '../../../common/base.entity';
import { Staff } from '../../staff/entities/staff.entity';

@Entity()
export class Attendance extends BaseEntityWithUUID {
  @Column({ type: 'timestamp', nullable: true })
  dateIn: Date;

  @Column({ type: 'timestamp', nullable: true })
  dateOut: Date;

  @ManyToOne(() => Staff, (staff) => staff.attendances, {
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  staff: Staff;
}
