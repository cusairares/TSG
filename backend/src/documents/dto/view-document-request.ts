import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Max, Min } from 'class-validator';

export type DocumentSortBy = 'date' | 'name';
export type SortOrder = 'asc' | 'desc';

export class ViewDocumentRequest {
  @IsOptional()
  @IsIn(['date', 'name'])
  sortBy?: DocumentSortBy;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  order?: SortOrder;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit?: number;
}
