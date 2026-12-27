import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingDayroomAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    sortOrder?: true;
}
