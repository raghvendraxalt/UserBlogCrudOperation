import { Body, Controller, Delete, Get, Param, UseGuards, Request, Put } from '@nestjs/common';
import { UsersService } from './users.service';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  // return current user
  @UseGuards(JwtAuthGuard)
  @Get('me')
  getProfile(@Request() req: any) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateUserDto, @Request() req: any) {
    // small protection: only allow self update
    if (req.user.id !== id) {
      return { statusCode: 403, message: 'Forbidden' };
    }
    return this.usersService.update(id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async remove(@Param('id') id: string, @Request() req: any) {
    if (req.user.id !== id) {
      return { statusCode: 403, message: 'Forbidden' };
    }
    return this.usersService.remove(id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findById(id);
  }

  @Get()
async findAll() {
  return this.usersService.findAll();
}

}


