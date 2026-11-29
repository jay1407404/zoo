import { Controller, Get } from '@nestjs/common';
import { CatService } from './cat.service.js';


// localhost:3000/cat
@Controller('cat')
export class CatController {
    constructor(private readonly catService: CatService) {}

     @Get()
      getHello(): string {
        return this.catService.getHello();
      }

      @Get('greet')
      public introduce(): string {
        return this.catService.introduce();
      }
}
