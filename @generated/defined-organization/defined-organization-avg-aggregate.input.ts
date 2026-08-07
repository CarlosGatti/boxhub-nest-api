import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;
}
