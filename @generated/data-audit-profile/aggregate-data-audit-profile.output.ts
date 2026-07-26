import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditProfileCountAggregate } from './data-audit-profile-count-aggregate.output';
import { DataAuditProfileAvgAggregate } from './data-audit-profile-avg-aggregate.output';
import { DataAuditProfileSumAggregate } from './data-audit-profile-sum-aggregate.output';
import { DataAuditProfileMinAggregate } from './data-audit-profile-min-aggregate.output';
import { DataAuditProfileMaxAggregate } from './data-audit-profile-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditProfile {

    @Field(() => DataAuditProfileCountAggregate, {nullable:true})
    _count?: DataAuditProfileCountAggregate;

    @Field(() => DataAuditProfileAvgAggregate, {nullable:true})
    _avg?: DataAuditProfileAvgAggregate;

    @Field(() => DataAuditProfileSumAggregate, {nullable:true})
    _sum?: DataAuditProfileSumAggregate;

    @Field(() => DataAuditProfileMinAggregate, {nullable:true})
    _min?: DataAuditProfileMinAggregate;

    @Field(() => DataAuditProfileMaxAggregate, {nullable:true})
    _max?: DataAuditProfileMaxAggregate;
}
