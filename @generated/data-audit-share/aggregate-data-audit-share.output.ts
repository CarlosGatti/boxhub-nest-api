import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditShareCountAggregate } from './data-audit-share-count-aggregate.output';
import { DataAuditShareAvgAggregate } from './data-audit-share-avg-aggregate.output';
import { DataAuditShareSumAggregate } from './data-audit-share-sum-aggregate.output';
import { DataAuditShareMinAggregate } from './data-audit-share-min-aggregate.output';
import { DataAuditShareMaxAggregate } from './data-audit-share-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditShare {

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
