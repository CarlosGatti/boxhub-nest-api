import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionUpdateManyMutationInput } from './defined-organization-form-submission-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationFormSubmissionArgs {

    @Field(() => DefinedOrganizationFormSubmissionUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateManyMutationInput)
    data!: DefinedOrganizationFormSubmissionUpdateManyMutationInput;

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereInput)
    where?: DefinedOrganizationFormSubmissionWhereInput;
}
