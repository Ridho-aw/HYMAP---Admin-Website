import { Controller, Get } from '@nestjs/common';
import { AdminProfileResponse, DashboardService, DashboardSummaryResponse } from './dashboard.service.js'

@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('admin')
    getAdminProfile(): Promise<AdminProfileResponse> {
        return this.dashboardService.getAdminProfile();
    }

    @Get('summary')
    getSummary(): Promise<DashboardSummaryResponse> {
        return this.dashboardService.getSummary();
    }
}