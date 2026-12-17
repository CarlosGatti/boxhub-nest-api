import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspSchedulePostCount {

    @Field(() => Int, {nullable:false})
    coverageRules?: number;

    @Field(() => Int, {nullable:false})
    assignments?: number;
}
