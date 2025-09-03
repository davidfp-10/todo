import { Controller, Delete, Get, Param, Post, Put, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
    constructor(private UserService: UserService) {}

    @Get('all')
    findAll(@Req() request: Request) {
        return this.UserService.findAll();
    }

    @Get(':name')
    findOne(@Param('name') name: String): string {
        return `This action returns ${name} users`;
    }

    @Get()
    find(@Query('age') age: number, @Query('breed') breed: string) {
        return `This action returns all user filtered by age: ${age} and breed: ${breed}`;
    }

    @Post()
    create(): string {
        return 'This action adds a new user';
    }

    @Put(':id')
    update(@Param('id') id: string): string {
        return `This action update user id ${id}`;
    }

    @Delete(':id')
    delete(@Param('id') id: string): string {
        return `This action delete user id ${id}`;
    }
}
