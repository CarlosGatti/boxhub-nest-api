import { Args, Query, Resolver } from '@nestjs/graphql';
import { CspOperationsService } from './csp-operations.service';
import { CspDisplayBoardView } from './types/csp-operations.types';

/** TV board — requires issued display session token (not JWT). */
@Resolver()
export class CspDisplayBoardResolver {
  constructor(private readonly ops: CspOperationsService) {}

  @Query(() => CspDisplayBoardView, { name: 'cspDisplayBoard' })
  cspDisplayBoard(@Args('sessionToken') sessionToken: string) {
    return this.ops.cspDisplayBoard(sessionToken);
  }
}