import { Injectable } from '@nestjs/common';

@Injectable() //Decorater
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  getDetail(): string {
    return 'Here are ZOO details!';
  }
}
