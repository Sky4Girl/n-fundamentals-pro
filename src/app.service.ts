import { Inject, Injectable } from '@nestjs/common';
import { DevConfigService } from './common/providers/DevConfigService';


@Injectable()
export class AppService {
  constructor(private devConfigService: DevConfigService, @Inject('CONFIG')
  private readonly config: {
    port: number;
  },) { console.log('config:', this.config); }
  getHello(): string {
    return `Hello I am learning Nest.js Fundamentals
${this.devConfigService.getDBHOST()}`;
  }
}