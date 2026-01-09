import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
  constructor(
    @InjectDataSource()
    private readonly dataSource: DataSource,
  ) {}

  async checkHealth() {
    const dbStatus = await this.checkDatabaseStatus();

    return {
      status: dbStatus.connected ? 'ok' : 'error',
      timestamp: new Date().toISOString(),
      database: {
        connected: dbStatus.connected,
        message: dbStatus.message,
      },
    };
  }

  async checkDatabase() {
    const dbStatus = await this.checkDatabaseStatus();

    if (!dbStatus.connected) {
      return {
        status: 'error',
        message: dbStatus.message,
        timestamp: new Date().toISOString(),
      };
    }

    return {
      status: 'ok',
      message: 'Database connection is healthy',
      timestamp: new Date().toISOString(),
      details: {
        database: this.dataSource.options.database,
        type: this.dataSource.options.type,
      },
    };
  }

  private async checkDatabaseStatus(): Promise<{
    connected: boolean;
    message: string;
  }> {
    try {
      if (!this.dataSource.isInitialized) {
        return {
          connected: false,
          message: 'Database connection not initialized',
        };
      }

      // Try to run a simple query to verify the connection
      await this.dataSource.query('SELECT 1');
      return {
        connected: true,
        message: 'Database connection is active',
      };
    } catch (error) {
      return {
        connected: false,
        message: `Database connection failed: ${error.message}`,
      };
    }
  }
}
