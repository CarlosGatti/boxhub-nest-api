import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspHousingAssignmentCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    inmateId!: number;

    @Field(() => Int, {nullable:false})
    cellId!: number;

    @Field(() => Int, {nullable:false})
    startedAt!: number;

    @Field(() => Int, {nullable:false})
    endedAt!: number;

    @Field(() => Int, {nullable:false})
    verifiedAt!: number;

    @Field(() => Int, {nullable:false})
    verifiedByUserId!: number;

    @Field(() => Int, {nullable:false})
    note!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
