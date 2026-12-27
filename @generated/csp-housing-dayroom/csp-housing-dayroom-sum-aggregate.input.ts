import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingDayroomSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
