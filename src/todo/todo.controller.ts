import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { TodosService } from './todo.service';
import { Todo } from './todo.interface';

@Controller('todos')
export class TodosController {
    constructor(private readonly todosService: TodosService) { }

    @Get()
    getAll() {
        return {
            status : 'done', 
            status_code : 200,
            message : 'data berhasil diambil',
            data: this.todosService.findAll()
        }
    }

    @Get(':id')
    getOne(@Param('id') id: string) {
        return this.todosService.findOne(Number(id));
    }

    @Post()
    create(@Body('title') title: string, @Body('status') status: string) {
        return this.todosService.create(title, status);
    }

    @Put(':id')
    update(
        @Param('id') id: string,
        @Body('title') title: string,
        @Body('status') status: string,
    ) {
        return this.todosService.update(Number(id), title, status);
    }

    @Delete(':id')
    remove(@Param('id') id: string): string {
        this.todosService.remove(Number(id));
        return `Todo dengan ID ${id} berhasil dihapus`;
    }
}
