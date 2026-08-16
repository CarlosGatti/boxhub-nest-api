import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationFormSubmissionSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;
}
