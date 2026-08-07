import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import { BillingService } from './billing.service';
import {
  BillingCheckoutSessionType,
  BillingPlanType,
  BillingPortalSessionType,
  BillingSubscriptionType,
  CreateBillingCheckoutInput,
  CreateBillingPortalInput,
} from './dto/billing.types';

@Resolver()
export class BillingResolver {
  constructor(private readonly billingService: BillingService) {}

  /** Public pricing catalog per product app (ACADEMY, BUCKET, …). */
  @Query(() => [BillingPlanType], { name: 'billingPlans' })
  billingPlans(@Args('appCode') appCode: string) {
    return this.billingService.listPlans(appCode);
  }

  @UseGuards(JwtAuthGuard)
  @Query(() => BillingSubscriptionType, {
    name: 'myBillingSubscription',
    nullable: true,
  })
  myBillingSubscription(
    @CurrentUser() user: User,
    @Args('appCode') appCode: string,
  ) {
    return this.billingService.getMySubscription(user.id, appCode);
  }

  @UseGuards(JwtAuthGuard)
  @Mutation(() => BillingCheckoutSessionType, {
    name: 'createBillingCheckoutSession',
  })
  createBillingCheckoutSession(
    @CurrentUser() user: User,
    @Args('input') input: CreateBillingCheckoutInput,
  ) {
    return this.billingService.createCheckoutSession(user.id, user.email, input);
  }

  @UseGuards(JwtAuthGuard)
  @Mutation(() => BillingPortalSessionType, {
    name: 'createBillingPortalSession',
  })
  createBillingPortalSession(
    @CurrentUser() user: User,
    @Args('input') input: CreateBillingPortalInput,
  ) {
    return this.billingService.createPortalSession(user.id, input);
  }
}
