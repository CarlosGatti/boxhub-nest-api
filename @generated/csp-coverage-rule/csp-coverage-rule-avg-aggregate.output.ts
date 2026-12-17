import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspCoverageRuleAvgAggregate {

    @Field(() => Float, {nullable:true})
    weekday?: number;

    @Field(() => Float, {nullable:true})
    requiredCount?: number;

    @Field(() => Float, {nullable:true})
    version?: number;
}
