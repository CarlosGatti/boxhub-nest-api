import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DataAuditRunCountAggregate } from './data-audit-run-count-aggregate.output';
import { DataAuditRunAvgAggregate } from './data-audit-run-avg-aggregate.output';
import { DataAuditRunSumAggregate } from './data-audit-run-sum-aggregate.output';
import { DataAuditRunMinAggregate } from './data-audit-run-min-aggregate.output';
import { DataAuditRunMaxAggregate } from './data-audit-run-max-aggregate.output';

@ObjectType()
export class AggregateDataAuditRun {

    @Field(() => DataAuditRunCountAggregate, {nullable:true})
    _count?: DataAuditRunCountAggregate;

    @Field(() => DataAuditRunAvgAggregate, {nullable:true})
    _avg?: DataAuditRunAvgAggregate;

    @Field(() => DataAuditRunSumAggregate, {nullable:true})
    _sum?: DataAuditRunSumAggregate;

    @Field(() => DataAuditRunMinAggregate, {nullable:true})
    _min?: DataAuditRunMinAggregate;

    @Field(() => DataAuditRunMaxAggregate, {nullable:true})
    _max?: DataAuditRunMaxAggregate;
}
