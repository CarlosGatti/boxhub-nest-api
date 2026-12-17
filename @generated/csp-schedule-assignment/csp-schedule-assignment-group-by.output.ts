import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspAssignmentType } from '../prisma/csp-assignment-type.enum';
import { CspScheduleAssignmentCountAggregate } from './csp-schedule-assignment-count-aggregate.output';
import { CspScheduleAssignmentMinAggregate } from './csp-schedule-assignment-min-aggregate.output';
import { CspScheduleAssignmentMaxAggregate } from './csp-schedule-assignment-max-aggregate.output';

@ObjectType()
export class CspScheduleAssignmentGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    revisionId!: string;

    @Field(() => String, {nullable:false})
    employeeId!: string;

    @Field(() => Date, {nullable:false})
    operationalDate!: Date | string;

    @Field(() => Date, {nullable:false})
    startsAt!: Date | string;

    @Field(() => Date, {nullable:false})
    endsAt!: Date | string;

    @Field(() => String, {nullable:true})
    postId?: string;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => CspAssignmentType, {nullable:false})
    assignmentType!: keyof typeof CspAssignmentType;

    @Field(() => String, {nullable:true})
    scheduleCode?: string;

    @Field(() => CspScheduleAssignmentCountAggregate, {nullable:true})
    _count?: CspScheduleAssignmentCountAggregate;

    @Field(() => CspScheduleAssignmentMinAggregate, {nullable:true})
    _min?: CspScheduleAssignmentMinAggregate;

    @Field(() => CspScheduleAssignmentMaxAggregate, {nullable:true})
    _max?: CspScheduleAssignmentMaxAggregate;
}
