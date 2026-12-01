import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import type { R2Folder } from '../../shared/r2.service.js';

export class CreateMemberDto {
  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập họ và tên thành viên' })
  @MaxLength(100)
  name: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nameEn?: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nameZh?: string;

  @IsString()
  @IsNotEmpty({ message: 'Vui lòng nhập chức vụ / vị trí' })
  position: string;

  @IsOptional()
  @IsString()
  positionEn?: string;

  @IsOptional()
  @IsString()
  positionZh?: string;

  @IsOptional()
  @IsString()
  story?: string;

  @IsOptional()
  @IsString()
  storyEn?: string;

  @IsOptional()
  @IsString()
  storyZh?: string;

  @IsOptional()
  @IsString()
  image?: string;
}

export class PresignMemberImageDto {
  @IsString()
  @IsNotEmpty()
  fileName: string;

  @IsOptional()
  @IsString()
  contentType?: string;

  @IsOptional()
  @IsIn(['members'])
  folder?: R2Folder;
}
