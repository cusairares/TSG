import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Document } from '../documents/entities/document.entity';
import { Student } from '../students/entities/student.entity';

export function createDatabaseConfig(
  configService: ConfigService,
): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    url: configService.get<string>('DATABASE_URL'),
    entities: [Student, Document],
    synchronize: configService.get<string>('NODE_ENV') !== 'production',
  };
}
