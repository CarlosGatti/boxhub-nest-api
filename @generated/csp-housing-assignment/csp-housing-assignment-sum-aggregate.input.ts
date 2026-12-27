import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingAssignmentSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    verifiedByUserId?: true;
}
