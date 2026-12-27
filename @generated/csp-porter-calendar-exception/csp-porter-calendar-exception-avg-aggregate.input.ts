import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterCalendarExceptionAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    createdByUserId?: true;
}
