import { Module } from '@nestjs/common';
import { DaerahKirimanController } from './daerah_kiriman.controller.js';
import { DaerahKirimanService } from './daerah_kiriman.service.js';

@Module({
    controllers: [DaerahKirimanController],
    providers: [DaerahKirimanService],
    exports: [DaerahKirimanService],
})
export class DaerahKirimanModule { }