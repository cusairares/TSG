import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Course } from './course.enum';

@Entity('students')
export class Student {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 30 })
  name: string;

  @Column({ type: 'varchar', length: 30 })
  surname: string;

  @Column({ type: 'varchar' })
  email: string;

  @Column({ type: 'enum', enum: Course })
  course: Course;

  @Column({ type: 'text', nullable: true })
  observations: string | null;
}
