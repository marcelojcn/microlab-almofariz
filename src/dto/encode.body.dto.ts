import { ApiProperty } from "@nestjs/swagger";
import { IsString } from "class-validator";

export class EncodeBodyDto {
	@ApiProperty({
		type: String,
		description: "The data to be encoded into a QR code, in string format",
		example: '{"name":"John Doe","age":30}',
	})
	@IsString()
	readonly data: string;
}
