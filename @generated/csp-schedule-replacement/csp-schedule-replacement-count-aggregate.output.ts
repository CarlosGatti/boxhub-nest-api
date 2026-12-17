import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleReplacementCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    revisionId!: number;

    @Field(() => Int, {nullable:false})
    absenceId!: number;

    @Field(() => Int, {nullable:false})
    originalAssignmentId!: number;

    @Field(() => Int, {nullable:false})
    coverEmployeeId!: number;

    @Field(() => Int, {nullable:false})
    coverAssignmentId!: number;

    @Field(() => Int, {nullable:false})
    note!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
