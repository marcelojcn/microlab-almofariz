import { ApiProperty } from "@nestjs/swagger";

export class DecodeBodyDto {
	@ApiProperty({
		type: "string",
		format: "binary",
		description: "QR code image file",
	})
	file: any;
}
