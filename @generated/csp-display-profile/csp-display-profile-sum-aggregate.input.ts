import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDisplayProfileSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    refreshSeconds?: true;
}
