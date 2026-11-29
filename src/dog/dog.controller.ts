import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import type { Request } from 'express';
import { DogService } from './dog.service.js';

@Controller('dog')
export class DogController {
    constructor(private readonly dogService: DogService) { }

    @Get()
    getHello(): string {
        return this.dogService.getHello();
    }

    @Get('greet/:id')
    public introduce(@Param() params: any, @Query()  query:any): string {
        console.log('params:', params);
        console.log('query:', query);
        return this.dogService.introduce();
    }

    @Post('edit')
public modifyDetail(@Body() body: any): string {
  console.log('body:', body);
  return this.dogService.modifyDetail();
}
}
