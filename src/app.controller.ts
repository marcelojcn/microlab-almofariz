import {
	Body,
	Controller,
	Post,
	StreamableFile,
	UploadedFile,
	UseInterceptors,
} from "@nestjs/common";
import { AppService } from "./app.service";
import { EncodeBodyDto } from "./dto/encode.body.dto";
import { ApiBody, ApiConsumes } from "@nestjs/swagger";
import { DecodeBodyDto } from "./dto/decode.body.dto";
import { FileInterceptor } from "@nestjs/platform-express/multer";

@Controller()
export class AppController {
	constructor(private readonly appService: AppService) {}

	@Post("encode")
	async encode(@Body() body: EncodeBodyDto): Promise<StreamableFile> {
		return await this.appService.encode(body.data);
	}

	@Post("decode")
	@ApiConsumes("multipart/form-data")
	@UseInterceptors(FileInterceptor("file"))
	@ApiBody({
		description: "List of cats",
		type: DecodeBodyDto,
	})
	async decode(@UploadedFile() file: Express.Multer.File): Promise<string> {
		return await this.appService.decode(file);
	}
}
