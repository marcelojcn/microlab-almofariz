import { Injectable } from "@nestjs/common";
import QRCode from "qrcode";

@Injectable()
export class AppService {
  getHello(): string {
    return "Hello World!";
  }

  async encode(data: unknown): Promise<string> {

    const dataAsString = JSON.stringify(data);

    return await QRCode.toDataURL(dataAsString);
  }

  decode(): unknown {
    return "";
  }
}
