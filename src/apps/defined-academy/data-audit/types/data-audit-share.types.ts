import { Field, InputType, Int, ObjectType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class CreateDataAuditShareInput {
  @Field(() => Int, { nullable: true })
  auditRunId?: number;

  @Field(() => String, { nullable: true })
  title?: string;

  @Field(() => String, { nullable: true })
  recipientName?: string;

  @Field(() => String, { nullable: true })
  personalMessage?: string;

  @Field(() => String, { nullable: true })
  inviteCtaLabel?: string;

  @Field(() => String, { nullable: true })
  invitePath?: string;

  @Field(() => Int, { nullable: true })
  expiresInDays?: number;
}

@ObjectType()
export class DataAuditShareLinkType {
  @Field(() => Int)
  id: number;

  @Field(() => Int)
  auditRunId: number;

  @Field()
  token: string;

  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  recipientName?: string | null;

  @Field(() => String, { nullable: true })
  personalMessage?: string | null;

  @Field(() => String, { nullable: true })
  inviteCtaLabel?: string | null;

  @Field(() => String, { nullable: true })
  invitePath?: string | null;

  @Field()
  shareUrl: string;

  @Field(() => Int)
  viewCount: number;

  @Field(() => Date, { nullable: true })
  lastViewedAt?: Date | null;

  @Field(() => Date, { nullable: true })
  expiresAt?: Date | null;

  @Field(() => Date, { nullable: true })
  revokedAt?: Date | null;

  @Field()
  createdAt: Date;

  @Field()
  isActive: boolean;
}

@ObjectType()
export class DataAuditSharePublicType {
  @Field()
  title: string;

  @Field(() => String, { nullable: true })
  recipientName?: string | null;

  @Field(() => String, { nullable: true })
  personalMessage?: string | null;

  @Field()
  inviteCtaLabel: string;

  @Field()
  inviteUrl: string;

  @Field(() => Date, { nullable: true })
  expiresAt?: Date | null;

  @Field(() => GraphQLJSON)
  report: unknown;
}
