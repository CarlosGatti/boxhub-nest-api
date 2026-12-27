import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterPositionSumAggregate {

    @Field(() => Int, {nullable:true})
    maxActiveAssignments?: number;
}
