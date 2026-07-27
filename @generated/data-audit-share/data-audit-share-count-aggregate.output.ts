import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditShareCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:false})
    token!: number;

    @Field(() => Int, {nullable:false})
    title!: number;

    @Field(() => Int, {nullable:false})
    recipientName!: number;

    @Field(() => Int, {nullable:false})
    personalMessage!: number;

    @Field(() => Int, {nullable:false})
    inviteCtaLabel!: number;

    @Field(() => Int, {nullable:false})
    invitePath!: number;

    @Field(() => Int, {nullable:false})
    reportPayload!: number;

    @Field(() => Int, {nullable:false})
    createdByUserId!: number;

    @Field(() => Int, {nullable:false})
    viewCount!: number;

    @Field(() => Int, {nullable:false})
    lastViewedAt!: number;

    @Field(() => Int, {nullable:false})
    expiresAt!: number;

    @Field(() => Int, {nullable:false})
    revokedAt!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
