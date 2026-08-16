import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionScalarWhereInput } from './defined-organization-form-submission-scalar-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionUpdateManyMutationInput } from './defined-organization-form-submission-update-many-mutation.input';

@InputType()
export class DefinedOrganizationFormSubmissionUpdateManyWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationFormSubmissionScalarWhereInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionScalarWhereInput)
    where!: DefinedOrganizationFormSubmissionScalarWhereInput;

    @Field(() => DefinedOrganizationFormSubmissionUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateManyMutationInput)
    data!: DefinedOrganizationFormSubmissionUpdateManyMutationInput;
}
