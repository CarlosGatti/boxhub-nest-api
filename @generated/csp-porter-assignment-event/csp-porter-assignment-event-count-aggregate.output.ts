import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentEventCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    assignmentId!: number;

    @Field(() => Int, {nullable:false})
    eventType!: number;

    @Field(() => Int, {nullable:false})
    previousStatus!: number;

    @Field(() => Int, {nullable:false})
    newStatus!: number;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Int, {nullable:false})
    occurredAt!: number;

    @Field(() => Int, {nullable:false})
    reason!: number;

    @Field(() => Int, {nullable:false})
    administrativeNote!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
