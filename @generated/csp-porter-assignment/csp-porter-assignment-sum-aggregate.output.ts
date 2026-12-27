import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentSumAggregate {

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Int, {nullable:true})
    assignedByUserId?: number;

    @Field(() => Int, {nullable:true})
    endedByUserId?: number;
}
