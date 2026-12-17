import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleRevisionSumAggregate {

    @Field(() => Int, {nullable:true})
    version?: number;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;
}
