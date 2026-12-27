import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentCount {

    @Field(() => Int, {nullable:false})
    replacementFor?: number;

    @Field(() => Int, {nullable:false})
    events?: number;
}
