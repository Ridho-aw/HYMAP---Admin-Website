import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpdateDaerahDto {
    @IsOptional()
    @IsString()
    groupName?: string;

    @IsOptional()
    @IsString()
    subRegion?: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    buyersCount?: number;
}