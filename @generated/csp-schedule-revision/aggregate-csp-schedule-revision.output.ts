import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleRevisionCountAggregate } from './csp-schedule-revision-count-aggregate.output';
import { CspScheduleRevisionAvgAggregate } from './csp-schedule-revision-avg-aggregate.output';
import { CspScheduleRevisionSumAggregate } from './csp-schedule-revision-sum-aggregate.output';
import { CspScheduleRevisionMinAggregate } from './csp-schedule-revision-min-aggregate.output';
import { CspScheduleRevisionMaxAggregate } from './csp-schedule-revision-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleRevision {

    @Field(() => CspScheduleRevisionCountAggregate, {nullable:true})
    _count?: CspScheduleRevisionCountAggregate;

    @Field(() => CspScheduleRevisionAvgAggregate, {nullable:true})
    _avg?: CspScheduleRevisionAvgAggregate;

    @Field(() => CspScheduleRevisionSumAggregate, {nullable:true})
    _sum?: CspScheduleRevisionSumAggregate;

    @Field(() => CspScheduleRevisionMinAggregate, {nullable:true})
    _min?: CspScheduleRevisionMinAggregate;

    @Field(() => CspScheduleRevisionMaxAggregate, {nullable:true})
    _max?: CspScheduleRevisionMaxAggregate;
}
