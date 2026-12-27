import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterCalendarExceptionSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    createdByUserId?: true;
}
