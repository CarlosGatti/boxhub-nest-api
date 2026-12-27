import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../core/prisma/prisma.service';

@Injectable()
export class CspOperationsAuditService {
  constructor(private readonly prisma: PrismaService) {}

  async log(
    facilityId: string,
    actorUserId: number,
    action: string,
    payload?: unknown,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prisma;
    await client.cspOperationsAuditEvent.create({
      data: {
        facilityId,
        actorUserId,
        action,
        payload: payload as Prisma.InputJsonValue,
      },
    });
  }
}