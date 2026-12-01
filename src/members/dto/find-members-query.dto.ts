import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsIn, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../shared/dto/pagination-query.dto.js';
import { SupportedLang } from '../members.service.js';

export class FindMembersQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({ example: '1', description: 'Trang hiện tại' })
  declare page?: number;

  @ApiPropertyOptional({ example: '12', description: 'Số lượng mỗi trang' })
  declare limit?: number;

  @ApiPropertyOptional({ example: 'vi', enum: SupportedLang, description: 'Ngôn ngữ trả về' })
  @IsOptional()
  @IsEnum(SupportedLang)
  lang?: SupportedLang;

  @ApiPropertyOptional({
    example: 'Giám đốc',
    description: 'Tìm theo tên hoặc chức vụ',
  })
  @IsOptional()
  @IsString()
  search?: string;
}
