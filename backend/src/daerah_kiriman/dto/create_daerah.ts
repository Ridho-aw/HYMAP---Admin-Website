import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateDaerahDto {
    @IsString()
    @IsNotEmpty({ message: 'Grup wilayah wajib diisi' })
    groupName: string;

    @IsString()
    @IsNotEmpty({ message: 'Sub-wilayah wajib diisi' })
    subRegion: string;

    @IsOptional()
    @IsInt()
    @Min(0)
    buyersCount?: number;
}