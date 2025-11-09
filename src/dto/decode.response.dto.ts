import { ApiResponseProperty } from "@nestjs/swagger";

export class DecodeResponseDto {
	@ApiResponseProperty({
		type: String,
		example: '{"name":"John Doe","age":30}',
	})
	readonly data: string;
}
