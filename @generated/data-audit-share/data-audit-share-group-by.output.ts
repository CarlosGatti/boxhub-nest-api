import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditShareCountAggregate } from './data-audit-share-count-aggregate.output';
import { DataAuditShareAvgAggregate } from './data-audit-share-avg-aggregate.output';
import { DataAuditShareSumAggregate } from './data-audit-share-sum-aggregate.output';
import { DataAuditShareMinAggregate } from './data-audit-share-min-aggregate.output';
import { DataAuditShareMaxAggregate } from './data-audit-share-max-aggregate.output';

@ObjectType()
export class DataAuditShareGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    recipientName?: string;

    @Field(() => String, {nullable:true})
    personalMessage?: string;

    @Field(() => String, {nullable:true})
    inviteCtaLabel?: string;

    @Field(() => String, {nullable:true})
    invitePath?: string;

    @Field(() => GraphQLJSON, {nullable:false})
    reportPayload!: any;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;

    @Field(() => Int, {nullable:false})
    viewCount!: number;

    @Field(() => Date, {nullable:true})
    lastViewedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    expiresAt?: Date | string;

    @Field(() => Date, {nullable:true})
    revokedAt?: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DataAuditShareCountAggregate, {nullable:true})
    _count?: DataAuditShareCountAggregate;

    @Field(() => DataAuditShareAvgAggregate, {nullable:true})
    _avg?: DataAuditShareAvgAggregate;

    @Field(() => DataAuditShareSumAggregate, {nullable:true})
    _sum?: DataAuditShareSumAggregate;

    @Field(() => DataAuditShareMinAggregate, {nullable:true})
    _min?: DataAuditShareMinAggregate;

    @Field(() => DataAuditShareMaxAggregate, {nullable:true})
    _max?: DataAuditShareMaxAggregate;
}
