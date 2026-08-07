import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;
}
