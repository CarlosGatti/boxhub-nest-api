import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspFacilityMemberAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    userId?: true;
}
