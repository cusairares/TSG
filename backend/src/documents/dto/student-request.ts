import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { Course } from '../../students/entities/course.enum';

// TypeScript types are erased at compile time into plain JS; decorators keep runtime HTTP validation rules
export class StudentRequest {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  surname: string;

  @IsEmail()
  email: string;

  @IsEnum(Course)
  course: Course;

  @IsOptional()
  @IsString()
  observations?: string | null;
}
