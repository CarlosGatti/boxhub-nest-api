import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditFindingCountAggregate } from './data-audit-finding-count-aggregate.output';
import { DataAuditFindingAvgAggregate } from './data-audit-finding-avg-aggregate.output';
import { DataAuditFindingSumAggregate } from './data-audit-finding-sum-aggregate.output';
import { DataAuditFindingMinAggregate } from './data-audit-finding-min-aggregate.output';
import { DataAuditFindingMaxAggregate } from './data-audit-finding-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditFinding {

    @Field(() => DataAuditFindingCountAggregate, {nullable:true})
    _count?: DataAuditFindingCountAggregate;

    @Field(() => DataAuditFindingAvgAggregate, {nullable:true})
    _avg?: DataAuditFindingAvgAggregate;

    @Field(() => DataAuditFindingSumAggregate, {nullable:true})
    _sum?: DataAuditFindingSumAggregate;

    @Field(() => DataAuditFindingMinAggregate, {nullable:true})
    _min?: DataAuditFindingMinAggregate;

    @Field(() => DataAuditFindingMaxAggregate, {nullable:true})
    _max?: DataAuditFindingMaxAggregate;
}
