import { ApiProperty } from '@nestjs/swagger';

class ErrorSimpleType {
  @ApiProperty({ required: false })
  status: string;

  @ApiProperty({ required: false })
  code: string;

  @ApiProperty({ required: false })
  title: string;
}

export class ErrorsType {
  @ApiProperty({
    isArray: true,
    required: false,
  })
  errors: ErrorSimpleType;
}
