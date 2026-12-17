import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleAssignmentCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    revisionId!: number;

    @Field(() => Int, {nullable:false})
    employeeId!: number;

    @Field(() => Int, {nullable:false})
    operationalDate!: number;

    @Field(() => Int, {nullable:false})
    startsAt!: number;

    @Field(() => Int, {nullable:false})
    endsAt!: number;

    @Field(() => Int, {nullable:false})
    postId!: number;

    @Field(() => Int, {nullable:false})
    shiftTemplateId!: number;

    @Field(() => Int, {nullable:false})
    assignmentType!: number;

    @Field(() => Int, {nullable:false})
    scheduleCode!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
