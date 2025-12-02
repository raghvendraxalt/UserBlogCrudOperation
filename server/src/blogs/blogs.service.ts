import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Blog } from './entities/blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { UsersService } from '../users/users.service';

@Injectable()
export class BlogsService {
  constructor(
    @InjectRepository(Blog) private repo: Repository<Blog>,
    private usersService: UsersService,
  ) {}

  async create(dto: CreateBlogDto, userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) throw new NotFoundException('Author not found');
    const blog = this.repo.create({
      title: dto.title,
      content: dto.content,
      author: user,
    });
    return this.repo.save(blog);
  }

  async findAll() {
    return this.repo.find({ relations: ['author'] });
  }

  async findOne(id: string) {
    const blog = await this.repo.findOne({ where: { id }, relations: ['author'] });
    if (!blog) throw new NotFoundException('Blog not found');
    return blog;
  }

  async update(id: string, dto: UpdateBlogDto, userId: string) {
    const blog = await this.findOne(id);
    if (blog.author.id !== userId) {
      throw new ForbiddenException('You do not own this blog');
    }
    Object.assign(blog, dto);
    return this.repo.save(blog);
  }

  async remove(id: string, userId: string) {
    const blog = await this.findOne(id);
    if (blog.author.id !== userId) {
      throw new ForbiddenException('You do not own this blog');
    }
    return this.repo.remove(blog);
  }

  async findByAuthor(userId: string) {
    return this.repo.find({ where: { author: { id: userId } }, relations: ['author'] });
  }
}

