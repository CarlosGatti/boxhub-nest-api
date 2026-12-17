import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspScheduleRevisionSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    version?: true;

    @Field(() => Boolean, {nullable:true})
    lockVersion?: true;

    @Field(() => Boolean, {nullable:true})
    createdByUserId?: true;
}
