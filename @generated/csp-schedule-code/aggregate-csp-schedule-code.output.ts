import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleCodeCountAggregate } from './csp-schedule-code-count-aggregate.output';
import { CspScheduleCodeMinAggregate } from './csp-schedule-code-min-aggregate.output';
import { CspScheduleCodeMaxAggregate } from './csp-schedule-code-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleCode {

    @Field(() => CspScheduleCodeCountAggregate, {nullable:true})
    _count?: CspScheduleCodeCountAggregate;

    @Field(() => CspScheduleCodeMinAggregate, {nullable:true})
    _min?: CspScheduleCodeMinAggregate;

    @Field(() => CspScheduleCodeMaxAggregate, {nullable:true})
    _max?: CspScheduleCodeMaxAggregate;
}
