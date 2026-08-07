import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { IsNotEmpty, IsString } from 'class-validator';
import {
  BillingProvider,
  BillingSubscriptionStatus,
} from '../billing.enums';

@ObjectType()
export class BillingPlanType {
  @Field(() => Int)
  id: number;

  @Field()
  appCode: string;

  @Field()
  code: string;

  @Field()
  name: string;

  @Field(() => String, { nullable: true })
  description?: string | null;

  @Field()
  interval: string;

  @Field(() => Int, { nullable: true })
  amountCents?: number | null;

  @Field()
  currency: string;

  @Field()
  active: boolean;

  @Field(() => Int)
  sortOrder: number;
}

@ObjectType()
export class BillingSubscriptionType {
  @Field(() => Int)
  id: number;

  @Field()
  appCode: string;

  @Field(() => BillingProvider)
  provider: BillingProvider;

  @Field(() => BillingSubscriptionStatus)
  status: BillingSubscriptionStatus;

  @Field(() => String, { nullable: true })
  planCode?: string | null;

  @Field()
  isEntitled: boolean;

  @Field(() => Date, { nullable: true })
  currentPeriodStart?: Date | null;

  @Field(() => Date, { nullable: true })
  currentPeriodEnd?: Date | null;

  @Field()
  cancelAtPeriodEnd: boolean;

  @Field(() => Date, { nullable: true })
  canceledAt?: Date | null;
}

@ObjectType()
export class BillingCheckoutSessionType {
  @Field()
  url: string;

  @Field()
  appCode: string;

  @Field()
  planCode: string;
}

@ObjectType()
export class BillingPortalSessionType {
  @Field()
  url: string;
}

@InputType()
export class CreateBillingCheckoutInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  appCode: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  planCode: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  successUrl: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  cancelUrl: string;
}

@InputType()
export class CreateBillingPortalInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  appCode: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  returnUrl: string;
}
