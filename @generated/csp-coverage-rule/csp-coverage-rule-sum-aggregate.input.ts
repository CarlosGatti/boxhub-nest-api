import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspCoverageRuleSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    weekday?: true;

    @Field(() => Boolean, {nullable:true})
    requiredCount?: true;

    @Field(() => Boolean, {nullable:true})
    version?: true;
}
