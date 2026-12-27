import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspOperationsAuditEventCountAggregate } from './csp-operations-audit-event-count-aggregate.output';
import { CspOperationsAuditEventAvgAggregate } from './csp-operations-audit-event-avg-aggregate.output';
import { CspOperationsAuditEventSumAggregate } from './csp-operations-audit-event-sum-aggregate.output';
import { CspOperationsAuditEventMinAggregate } from './csp-operations-audit-event-min-aggregate.output';
import { CspOperationsAuditEventMaxAggregate } from './csp-operations-audit-event-max-aggregate.output';

@ObjectType()
export class CspOperationsAuditEventGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => String, {nullable:false})
    action!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    payload?: any;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => CspOperationsAuditEventCountAggregate, {nullable:true})
    _count?: CspOperationsAuditEventCountAggregate;

    @Field(() => CspOperationsAuditEventAvgAggregate, {nullable:true})
    _avg?: CspOperationsAuditEventAvgAggregate;

    @Field(() => CspOperationsAuditEventSumAggregate, {nullable:true})
    _sum?: CspOperationsAuditEventSumAggregate;

    @Field(() => CspOperationsAuditEventMinAggregate, {nullable:true})
    _min?: CspOperationsAuditEventMinAggregate;

    @Field(() => CspOperationsAuditEventMaxAggregate, {nullable:true})
    _max?: CspOperationsAuditEventMaxAggregate;
}
