import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';

@InputType()
export class DefinedOrganizationFormSubmissionListRelationFilter {

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    every?: DefinedOrganizationFormSubmissionWhereInput;

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    some?: DefinedOrganizationFormSubmissionWhereInput;

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    none?: DefinedOrganizationFormSubmissionWhereInput;
}
