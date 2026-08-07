import { Module } from '@nestjs/common';
import { BillingModule } from '../../core/billing/billing.module';
import { PrismaService } from '../../core/prisma/prisma.service';
import { QrcodeResolver } from './qrcode.resolver';
import { QrcodeService } from './qrcode.service';

@Module({
  imports: [BillingModule],
  providers: [PrismaService, QrcodeService, QrcodeResolver],
})
export class QrcodeModule {}
