import { Args, Query, Resolver } from '@nestjs/graphql';
import { DataAuditShareService } from './services/data-audit-share.service';
import { DataAuditSharePublicType } from './types/data-audit-share.types';

/** Public stakeholder report — no JWT. Access controlled by unguessable token. */
@Resolver()
export class DataAuditSharePublicResolver {
  constructor(private readonly shareService: DataAuditShareService) {}

  @Query(() => DataAuditSharePublicType, { name: 'dataAuditSharePublic' })
  async dataAuditSharePublic(@Args('token') token: string) {
    return this.shareService.getPublicByToken(token);
  }
}
