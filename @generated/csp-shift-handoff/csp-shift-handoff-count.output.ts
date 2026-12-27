import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffCount {

    @Field(() => Int, {nullable:false})
    requestLinks?: number;
}
