import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DaerahKiriman } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDaerahDto } from './dto/create_daerah.js';
import { UpdateDaerahDto } from './dto/update_daerahh.js';

export interface BuyerListResponse {
    regionName: string;
    buyersList: string[];
}

@Injectable()
export class DaerahKirimanService {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(): Promise<DaerahKiriman[]> {
        return this.prisma.daerahKiriman.findMany({
            orderBy: [{ groupName: 'asc' }, { subRegion: 'asc' }],
        });
    }

    async findOne(id: number): Promise<DaerahKiriman> {
        const daerah = await this.prisma.daerahKiriman.findUnique({ where: { id } });
        if (!daerah) {
            throw new NotFoundException(`Daerah kiriman dengan ID ${id} tidak ditemukan`);
        }
        return daerah;
    }

    async findBuyersByRegion(id: number): Promise<BuyerListResponse> {
        const daerah = await this.prisma.daerahKiriman.findUnique({
            where: { id },
            include: {
                pelanggan: {
                    select: { nama: true },
                    orderBy: { nama: 'asc' },
                },
            },
        });

        if (!daerah) {
            throw new NotFoundException(`Daerah kiriman dengan ID ${id} tidak ditemukan`);
        }

        return {
            regionName: `${daerah.groupName} - ${daerah.subRegion}`,
            buyersList: daerah.pelanggan.map((p) => p.nama),
        };
    }

    async create(dto: CreateDaerahDto): Promise<DaerahKiriman> {
        const existing = await this.prisma.daerahKiriman.findUnique({
            where: {
                groupName_subRegion: { groupName: dto.groupName, subRegion: dto.subRegion },
            },
        });

        if (existing) {
            throw new ConflictException('Kombinasi grup wilayah dan sub-wilayah sudah ada');
        }

        return this.prisma.daerahKiriman.create({
            data: {
                groupName: dto.groupName,
                subRegion: dto.subRegion,
                buyersCount: dto.buyersCount ?? 0,
            },
        });
    }

    async update(id: number, dto: UpdateDaerahDto): Promise<DaerahKiriman> {
        await this.findOne(id);
        return this.prisma.daerahKiriman.update({ where: { id }, data: dto });
    }

    async remove(id: number): Promise<{ deleted: boolean; id: number }> {
        await this.findOne(id);
        await this.prisma.daerahKiriman.delete({ where: { id } });
        return { deleted: true, id };
    }
}