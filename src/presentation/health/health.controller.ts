import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Check overall application health' })
  @ApiOkResponse({
    description: 'Health status of the application',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        database: {
          type: 'object',
          properties: {
            connected: { type: 'boolean', example: true },
            message: { type: 'string', example: 'Database connection is active' },
          },
        },
      },
    },
  })
  async check() {
    return this.healthService.checkHealth();
  }

  @Get('db')
  @ApiOperation({ summary: 'Check database connection status' })
  @ApiOkResponse({
    description: 'Database connection status',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'ok' },
        message: { type: 'string', example: 'Database connection is healthy' },
        timestamp: { type: 'string', example: '2024-01-01T00:00:00.000Z' },
        details: {
          type: 'object',
          properties: {
            database: { type: 'string', example: 'nest_crud_db' },
            type: { type: 'string', example: 'postgres' },
          },
        },
      },
    },
  })
  async checkDatabase() {
    return this.healthService.checkDatabase();
  }
}
