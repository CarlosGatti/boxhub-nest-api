import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleReplacementCountAggregate } from './csp-schedule-replacement-count-aggregate.output';
import { CspScheduleReplacementMinAggregate } from './csp-schedule-replacement-min-aggregate.output';
import { CspScheduleReplacementMaxAggregate } from './csp-schedule-replacement-max-aggregate.output';

@ObjectType()
export class CspScheduleReplacementGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    absenceId!: string;

    @Field(() => String, {nullable:false})
    originalAssignmentId!: string;

    @Field(() => String, {nullable:false})
    coverEmployeeId!: string;

    @Field(() => String, {nullable:true})
    coverAssignmentId?: string;

    @Field(() => String, {nullable:true})
    note?: string;

    @Field(() => CspScheduleReplacementCountAggregate, {nullable:true})
    _count?: CspScheduleReplacementCountAggregate;

    @Field(() => CspScheduleReplacementMinAggregate, {nullable:true})
    _min?: CspScheduleReplacementMinAggregate;

    @Field(() => CspScheduleReplacementMaxAggregate, {nullable:true})
    _max?: CspScheduleReplacementMaxAggregate;
}
