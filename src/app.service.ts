import {
	BadRequestException,
	Injectable,
	StreamableFile,
} from "@nestjs/common";
import { toBuffer } from "qrcode";
import Stream from "stream";
import jsQR from "jsqr";
import sharp from "sharp";

@Injectable()
export class AppService {
	async encode(data: string): Promise<StreamableFile> {
		const buffer = await toBuffer(data);

		const stream = new Stream.Readable();
		stream.push(buffer);
		stream.push(null); // Indicate the end of the stream

		return new StreamableFile(stream);
	}

	async decode(file: Express.Multer.File): Promise<string> {
		if (!file) {
			throw new BadRequestException("No file provided");
		}

		try {
			// Convert the image to raw RGBA pixels
			const { data, info } = await sharp(file.buffer)
				.ensureAlpha()
				.raw()
				.toBuffer({ resolveWithObject: true });

			// Create the BitMatrix that jsQR expects
			const qrCode = jsQR(
				new Uint8ClampedArray(data.buffer),
				info.width,
				info.height,
			);

			if (!qrCode) {
				throw new BadRequestException("No QR code found in image");
			}

			return qrCode.data;
		} catch (error) {
			throw new BadRequestException(
				"Failed to process image: " + (error as Error).message,
			);
		}
	}
}
