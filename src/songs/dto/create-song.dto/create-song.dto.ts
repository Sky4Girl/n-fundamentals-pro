import {
    IsArray,
    IsDateString,
    IsInt,
    IsMilitaryTime,
    IsNotEmpty,
    IsOptional,
    IsString,
} from "class-validator";

export class CreateSongDto {
    @IsString()
    @IsNotEmpty()
    readonly title;

    @IsNotEmpty()
    @IsString({ each: true })
    @IsArray()
    readonly artists;

    @IsDateString()
    @IsNotEmpty()
    readonly releasedDate: Date;

    @IsMilitaryTime()
    @IsNotEmpty()
    readonly duration: Date;

    @IsString()
    @IsOptional()
    readonly lyrics: string;
}
