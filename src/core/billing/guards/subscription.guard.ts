import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { Reflector } from '@nestjs/core';
import { BillingService } from '../billing.service';

export const SUBSCRIPTION_APP_CODE_KEY = 'subscriptionAppCode';

/** Require an active paid/trial subscription for the given App.code (e.g. ACADEMY). */
export const RequireSubscription = (appCode: string) =>
  SetMetadata(SUBSCRIPTION_APP_CODE_KEY, appCode.toUpperCase());

@Injectable()
export class SubscriptionGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly billingService: BillingService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const appCode = this.reflector.get<string>(
      SUBSCRIPTION_APP_CODE_KEY,
      context.getHandler(),
    );
    if (!appCode) return true;

    const ctx = GqlExecutionContext.create(context);
    const user = ctx.getContext().req?.user;
    if (!user) {
      throw new ForbiddenException('User not authenticated');
    }

    const entitled = await this.billingService.hasActiveEntitlement(
      user.id,
      appCode,
    );
    if (!entitled) {
      throw new ForbiddenException(
        `Active subscription required for ${appCode}`,
      );
    }

    return true;
  }
}
