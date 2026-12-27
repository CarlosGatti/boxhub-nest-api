import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffSumAggregate {

    @Field(() => Int, {nullable:true})
    acknowledgedByUserId?: number;
}
