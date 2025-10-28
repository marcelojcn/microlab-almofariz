import { Body, Controller, Get, Post } from "@nestjs/common";
import { AppService } from "./app.service";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("encode")
  async encode(@Body() body: unknown): Promise<string> {
    return this.appService.encode(body);
  }

  @Post("decode")
  decode(): string {
    return "";
  }
}
