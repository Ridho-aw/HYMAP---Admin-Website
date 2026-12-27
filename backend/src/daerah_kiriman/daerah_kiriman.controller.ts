// src/daerah-kiriman/daerah-kiriman.controller.ts
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { DaerahKiriman } from '@prisma/client';
import { BuyerListResponse, DaerahKirimanService } from './daerah_kiriman.service.js';
import { CreateDaerahDto } from './dto/create_daerah.js';
import { UpdateDaerahDto } from './dto/update_daerahh.js';

@Controller('daerah-kiriman')
export class DaerahKirimanController {
    constructor(private readonly daerahService: DaerahKirimanService) { }

    @Get()
    findAll(): Promise<DaerahKiriman[]> {
        return this.daerahService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number): Promise<DaerahKiriman> {
        return this.daerahService.findOne(id);
    }

    @Get(':id/buyers')
    findBuyers(@Param('id', ParseIntPipe) id: number): Promise<BuyerListResponse> {
        return this.daerahService.findBuyersByRegion(id);
    }

    @Post()
    create(@Body() dto: CreateDaerahDto): Promise<DaerahKiriman> {
        return this.daerahService.create(dto);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateDaerahDto,
    ): Promise<DaerahKiriman> {
        return this.daerahService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number): Promise<{ deleted: boolean; id: number }> {
        return this.daerahService.remove(id);
    }
}
