import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleEmployeeCount {

    @Field(() => Int, {nullable:false})
    assignments?: number;

    @Field(() => Int, {nullable:false})
    replacementsAsCover?: number;
}
