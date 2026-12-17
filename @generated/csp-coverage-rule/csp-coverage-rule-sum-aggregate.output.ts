import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspCoverageRuleSumAggregate {

    @Field(() => Int, {nullable:true})
    weekday?: number;

    @Field(() => Int, {nullable:true})
    requiredCount?: number;

    @Field(() => Int, {nullable:true})
    version?: number;
}
