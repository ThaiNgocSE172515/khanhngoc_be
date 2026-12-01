import { ApiPropertyOptional } from '@nestjs/swagger';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto.js';
import { IsEnum, IsIn, IsOptional, IsString } from 'class-validator';
import { SupportedLang } from '../hiring.service.js';

export class FindHiringQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: '1', description: 'Trang hiện tại' })
  declare page?: number;

  @ApiPropertyOptional({ example: '10', description: 'Số lượng mỗi trang' })
  declare limit?: number;

  @ApiPropertyOptional({
    example: 'vi',
    enum: SupportedLang,
    description: 'Ngôn ngữ trả về',
  })
  @IsOptional()
  @IsEnum(SupportedLang)
  lang?: SupportedLang;

  @ApiPropertyOptional({ example: 'BIM', description: 'Từ khóa tìm kiếm' })
  @IsOptional()
  @IsString()
  q?: string;

  @ApiPropertyOptional({ example: 'Senior', description: 'Lọc theo cấp bậc' })
  @IsOptional()
  @IsString()
  level?: string;

  @ApiPropertyOptional({
    example: 'Hồ Chí Minh',
    description: 'Lọc theo địa điểm',
  })
  @IsOptional()
  @IsString()
  location?: string;
}
