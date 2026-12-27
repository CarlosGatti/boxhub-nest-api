import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingTierAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
