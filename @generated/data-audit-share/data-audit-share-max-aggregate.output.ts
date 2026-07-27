import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditShareMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => String, {nullable:true})
    token?: string;

    @Field(() => String, {nullable:true})
    title?: string;

    @Field(() => String, {nullable:true})
    recipientName?: string;

    @Field(() => String, {nullable:true})
    personalMessage?: string;

    @Field(() => String, {nullable:true})
    inviteCtaLabel?: string;

    @Field(() => String, {nullable:true})
    invitePath?: string;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Int, {nullable:true})
    viewCount?: number;

    @Field(() => Date, {nullable:true})
    lastViewedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    expiresAt?: Date | string;

    @Field(() => Date, {nullable:true})
    revokedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
