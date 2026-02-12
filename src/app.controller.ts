import { Controller, Get, Query, Req, Headers } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/coupon')
  async getCoupons(@Query() query: any,@Headers('authorization') authorization: string,): Promise<any> {
    return { coupons: await this.appService.getCoupons(query,authorization) };
  }
}
