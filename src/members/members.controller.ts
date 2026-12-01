import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { MembersService, SupportedLang } from './members.service.js';
import {
  CreateMemberDto,
  PresignMemberImageDto,
} from './dto/create-member.dto.js';
import { UpdateMemberDto } from './dto/update-member.dto.js';
import { FindMembersQueryDto } from './dto/find-members-query.dto.js';

@Controller('members')
export class MembersController {
  constructor(private readonly membersService: MembersService) {}

  @Post('presign')
  createPresignedUrl(@Body() dto: PresignMemberImageDto) {
    return this.membersService.createPresignedImageUrl(dto);
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: 20 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(
            new BadRequestException('Vui lòng tải lên tệp hình ảnh hợp lệ'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  create(
    @Body() createMemberDto: CreateMemberDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.membersService.create(createMemberDto, file);
  }

  @Get()
  findAll(@Query() query: FindMembersQueryDto) {
    return this.membersService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Query('lang') lang?: SupportedLang) {
    return this.membersService.findOne(id, lang);
  }

  @Patch(':id')
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: 20 * 1024 * 1024 },
      fileFilter: (_req, file, cb) => {
        if (!file.mimetype.startsWith('image/')) {
          return cb(
            new BadRequestException('Vui lòng tải lên tệp hình ảnh hợp lệ'),
            false,
          );
        }
        cb(null, true);
      },
    }),
  )
  update(
    @Param('id') id: string,
    @Body() updateMemberDto: UpdateMemberDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.membersService.update(id, updateMemberDto, file);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.membersService.remove(id);
  }
}
