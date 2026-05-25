import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, MoreThan, LessThan } from 'typeorm';
import { Announcement, AnnouncementRead, AnnouncementCategory, AnnouncementPriority } from './entities/announcement.entity';
import { User } from '../users/entities/user.entity';

export interface CreateAnnouncementDto {
  title: string;
  message: string;
  category?: AnnouncementCategory;
  priority?: AnnouncementPriority;
  isUrgent?: boolean;
  publishAt?: Date;
  expiresAt?: Date;
  targetDepartment?: string;
  targetYear?: number;
  targetProgram?: string;
  requireConfirmation?: boolean;
}

export interface UpdateAnnouncementDto extends Partial<CreateAnnouncementDto> {
  isActive?: boolean;
}

@Injectable()
export class AnnouncementsService {
  constructor(
    @InjectRepository(Announcement)
    private readonly announcementRepo: Repository<Announcement>,
    @InjectRepository(AnnouncementRead)
    private readonly announcementReadRepo: Repository<AnnouncementRead>,
  ) {}

  async create(createDto: CreateAnnouncementDto, creator: User): Promise<Announcement> {
    const announcement = this.announcementRepo.create({
      ...createDto,
      createdBy: creator,
      createdById: creator.id,
      isActive: true,
      viewCount: 0,
    });

    return await this.announcementRepo.save(announcement);
  }

  async findAll(filters: {
    category?: AnnouncementCategory;
    isActive?: boolean;
    search?: string;
    limit?: number;
    offset?: number;
    userId?: string;
  }): Promise<{ data: Announcement[]; total: number }> {
    const { category, isActive = true, search, limit = 20, offset = 0, userId } = filters;

    const queryBuilder = this.announcementRepo
      .createQueryBuilder('announcement')
      .leftJoinAndSelect('announcement.createdBy', 'createdBy')
      .where('announcement.isActive = :isActive', { isActive });

    if (category) {
      queryBuilder.andWhere('announcement.category = :category', { category });
    }

    if (search) {
      queryBuilder.andWhere(
        '(announcement.title LIKE :search OR announcement.message LIKE :search)',
        { search: `%${search}%` },
      );
    }

    // Filter by user-specific targeting
    if (userId) {
      // In a real app, you'd fetch the user and filter based on their profile
      // For now, we'll show all non-targeted announcements plus targeted ones
      queryBuilder.andWhere(
        '(announcement.targetDepartment IS NULL OR announcement.targetYear IS NULL OR announcement.targetProgram IS NULL)',
      );
    }

    // Only show published announcements
    queryBuilder.andWhere('announcement.publishAt <= NOW()');

    // Exclude expired announcements
    queryBuilder.andWhere(
      '(announcement.expiresAt IS NULL OR announcement.expiresAt > NOW())',
    );

    queryBuilder
      .orderBy('announcement.isUrgent', 'DESC')
      .addOrderBy('announcement.priority', 'DESC')
      .addOrderBy('announcement.publishAt', 'DESC')
      .skip(offset)
      .take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    return { data, total };
  }

  async findOne(id: string, userId?: string): Promise<Announcement> {
    const announcement = await this.announcementRepo.findOne({
      where: { id },
      relations: ['createdBy'],
    });

    if (!announcement) {
      throw new NotFoundException(`Announcement with ID ${id} not found`);
    }

    // Mark as read if userId is provided
    if (userId) {
      await this.markAsRead(id, userId);
    }

    // Increment view count
    announcement.viewCount += 1;
    await this.announcementRepo.save(announcement);

    return announcement;
  }

  async markAsRead(announcementId: string, userId: string): Promise<void> {
    const existing = await this.announcementReadRepo.findOne({
      where: {
        announcementId,
        userId,
      },
    });

    if (!existing) {
      const read = this.announcementReadRepo.create({
        announcementId,
        userId,
        readAt: new Date(),
      });
      await this.announcementReadRepo.save(read);
    }
  }

  async confirmReading(announcementId: string, userId: string): Promise<void> {
    const read = await this.announcementReadRepo.findOne({
      where: {
        announcementId,
        userId,
      },
    });

    if (!read) {
      throw new NotFoundException('Reading record not found');
    }

    read.confirmed = true;
    read.confirmedAt = new Date();
    await this.announcementReadRepo.save(read);
  }

  async update(id: string, updateDto: UpdateAnnouncementDto): Promise<Announcement> {
    const announcement = await this.findOne(id);

    Object.assign(announcement, updateDto);
    return await this.announcementRepo.save(announcement);
  }

  async remove(id: string): Promise<void> {
    const announcement = await this.findOne(id);
    await this.announcementRepo.remove(announcement);
  }

  async getUnreadCount(userId: string): Promise<number> {
    const user = { id: userId } as User;
    
    const queryBuilder = this.announcementRepo
      .createQueryBuilder('announcement')
      .leftJoin('announcement.reads', 'read', 'read.userId = :userId', { userId })
      .where('announcement.isActive = true')
      .andWhere('announcement.publishAt <= NOW()')
      .andWhere('(announcement.expiresAt IS NULL OR announcement.expiresAt > NOW())')
      .andWhere('read.id IS NULL');

    return await queryBuilder.getCount();
  }

  async getUserAnnouncements(userId: string, filters?: {
    category?: AnnouncementCategory;
    isRead?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<{ data: Announcement[]; total: number }> {
    const { category, isRead, limit = 20, offset = 0 } = filters || {};

    const queryBuilder = this.announcementRepo
      .createQueryBuilder('announcement')
      .leftJoinAndSelect('announcement.createdBy', 'createdBy')
      .leftJoin('announcement.reads', 'read', 'read.userId = :userId', { userId })
      .where('announcement.isActive = true')
      .andWhere('announcement.publishAt <= NOW()')
      .andWhere('(announcement.expiresAt IS NULL OR announcement.expiresAt > NOW())');

    if (category) {
      queryBuilder.andWhere('announcement.category = :category', { category });
    }

    if (isRead === true) {
      queryBuilder.andWhere('read.id IS NOT NULL');
    } else if (isRead === false) {
      queryBuilder.andWhere('read.id IS NULL');
    }

    queryBuilder
      .orderBy('announcement.isUrgent', 'DESC')
      .addOrderBy('announcement.priority', 'DESC')
      .addOrderBy('announcement.publishAt', 'DESC')
      .skip(offset)
      .take(limit);

    const [data, total] = await queryBuilder.getManyAndCount();

    return { data, total };
  }
}
