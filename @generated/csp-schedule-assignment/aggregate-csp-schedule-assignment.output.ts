import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleAssignmentCountAggregate } from './csp-schedule-assignment-count-aggregate.output';
import { CspScheduleAssignmentMinAggregate } from './csp-schedule-assignment-min-aggregate.output';
import { CspScheduleAssignmentMaxAggregate } from './csp-schedule-assignment-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleAssignment {

    @Field(() => CspScheduleAssignmentCountAggregate, {nullable:true})
    _count?: CspScheduleAssignmentCountAggregate;

    @Field(() => CspScheduleAssignmentMinAggregate, {nullable:true})
    _min?: CspScheduleAssignmentMinAggregate;

    @Field(() => CspScheduleAssignmentMaxAggregate, {nullable:true})
    _max?: CspScheduleAssignmentMaxAggregate;
}
