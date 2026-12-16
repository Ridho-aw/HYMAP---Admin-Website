import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export interface AdminProfileResponse {
    id: number;
    username: string;
    name: string;
    email: string;
    role: string;
}

export interface DashboardSummaryResponse {
    totalKiriman: number;
    totalDaerah: number;
    galonDipinjam: number;
    stokGalon: number;
}

@Injectable()
export class DashboardService {
    constructor(private readonly prisma: PrismaService) { }

    async getAdminProfile(): Promise<AdminProfileResponse> {
        const admin = await this.prisma.admin.findFirst({
            select: { id: true, username: true, name: true, email: true, role: true },
        });

        if (!admin) {
            throw new NotFoundException('Data admin tidak ditemukan');
        }

        return admin;
    }

    async getSummary(): Promise<DashboardSummaryResponse> {
        const [totalKiriman, totalDaerah, stok] = await Promise.all([
            this.prisma.jadwalPengiriman.count(),
            this.prisma.daerahKiriman.count(),
            this.prisma.stokGalon.findFirst(),
        ]);

        return {
            totalKiriman,
            totalDaerah,
            galonDipinjam: stok?.galonDipinjam ?? 0,
            stokGalon: stok?.stokTersedia ?? 0,
        };
    }
}