import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspInmateTemporaryStatusCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    inmateId!: number;

    @Field(() => Int, {nullable:false})
    statusKind!: number;

    @Field(() => Int, {nullable:false})
    effectiveAt!: number;

    @Field(() => Int, {nullable:false})
    endedAt!: number;

    @Field(() => Int, {nullable:false})
    note!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
