import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleCodeCountAggregate } from './csp-schedule-code-count-aggregate.output';
import { CspScheduleCodeMinAggregate } from './csp-schedule-code-min-aggregate.output';
import { CspScheduleCodeMaxAggregate } from './csp-schedule-code-max-aggregate.output';

@ObjectType()
export class CspScheduleCodeGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => Boolean, {nullable:false})
    countsAsWork!: boolean;

    @Field(() => Boolean, {nullable:false})
    needsReview!: boolean;

    @Field(() => CspScheduleCodeCountAggregate, {nullable:true})
    _count?: CspScheduleCodeCountAggregate;

    @Field(() => CspScheduleCodeMinAggregate, {nullable:true})
    _min?: CspScheduleCodeMinAggregate;

    @Field(() => CspScheduleCodeMaxAggregate, {nullable:true})
    _max?: CspScheduleCodeMaxAggregate;
}
