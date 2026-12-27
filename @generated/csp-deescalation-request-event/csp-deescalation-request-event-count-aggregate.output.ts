import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestEventCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    requestId!: number;

    @Field(() => Int, {nullable:false})
    fromStatus!: number;

    @Field(() => Int, {nullable:false})
    toStatus!: number;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Int, {nullable:false})
    occurredAt!: number;

    @Field(() => Int, {nullable:false})
    note!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
