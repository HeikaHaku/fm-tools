import { Controller, Get, HttpCode } from '@nestjs/common';

declare module 'Express' {
  export interface Request {
    user: any;
  }
}

@Controller({
  version: '1',
})
export class AppController {
  @Get('/')
  @HttpCode(404)
  getRoot(): string {
    return 'Page Not Found.';
  }

  @Get('/api/v1')
  @HttpCode(400)
  getApi(): string {
    return 'Page Not Found.';
  }
}
