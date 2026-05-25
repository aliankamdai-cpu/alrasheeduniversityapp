import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { AnnouncementsService, CreateAnnouncementDto, UpdateAnnouncementDto } from './announcements.service';
import { Announcement, AnnouncementCategory, AnnouncementPriority } from './entities/announcement.entity';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@ApiTags('announcements')
@Controller('announcements')
export class AnnouncementsController {
  constructor(private readonly announcementsService: AnnouncementsService) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'teacher')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new announcement' })
  async create(
    @Body() createDto: CreateAnnouncementDto,
    @Request() req,
  ): Promise<Announcement> {
    return this.announcementsService.create(createDto, req.user);
  }

  @Get()
  @ApiOperation({ summary: 'Get all announcements' })
  @ApiQuery({ name: 'category', required: false, enum: AnnouncementCategory })
  @ApiQuery({ name: 'search', required: false })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'offset', required: false, type: Number })
  async findAll(
    @Query('category') category?: AnnouncementCategory,
    @Query('search') search?: string,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
    @Request() req?: any,
  ) {
    const userId = req?.user?.id;
    return this.announcementsService.findAll({
      category,
      search,
      limit: limit ? parseInt(limit.toString(), 10) : 20,
      offset: offset ? parseInt(offset.toString(), 10) : 0,
      userId,
    });
  }

  @Get('my')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get announcements for current user' })
  @ApiQuery({ name: 'isRead', required: false, type: Boolean })
  @ApiQuery({ name: 'category', required: false, enum: AnnouncementCategory })
  async getUserAnnouncements(
    @Request() req,
    @Query('isRead') isRead?: boolean,
    @Query('category') category?: AnnouncementCategory,
    @Query('limit') limit?: number,
    @Query('offset') offset?: number,
  ) {
    return this.announcementsService.getUserAnnouncements(req.user.id, {
      isRead: isRead !== undefined ? isRead : undefined,
      category,
      limit: limit ? parseInt(limit.toString(), 10) : 20,
      offset: offset ? parseInt(offset.toString(), 10) : 0,
    });
  }

  @Get('unread-count')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get unread announcements count' })
  async getUnreadCount(@Request() req): Promise<{ count: number }> {
    const count = await this.announcementsService.getUnreadCount(req.user.id);
    return { count };
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get announcement by ID' })
  async findOne(@Param('id') id: string, @Request() req): Promise<Announcement> {
    return this.announcementsService.findOne(id, req.user.id);
  }

  @Post(':id/mark-read')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Mark announcement as read' })
  async markAsRead(@Param('id') id: string, @Request() req): Promise<{ success: boolean }> {
    await this.announcementsService.markAsRead(id, req.user.id);
    return { success: true };
  }

  @Post(':id/confirm')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Confirm reading an announcement' })
  async confirmReading(@Param('id') id: string, @Request() req): Promise<{ success: boolean }> {
    await this.announcementsService.confirmReading(id, req.user.id);
    return { success: true };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin', 'teacher')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update an announcement' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateAnnouncementDto,
  ): Promise<Announcement> {
    return this.announcementsService.update(id, updateDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete an announcement' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.announcementsService.remove(id);
  }
}
