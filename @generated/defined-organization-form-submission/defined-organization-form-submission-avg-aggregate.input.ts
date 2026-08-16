import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationFormSubmissionAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;
}
