import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCreateInput } from './defined-organization-form-submission-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationFormSubmissionArgs {

    @Field(() => DefinedOrganizationFormSubmissionCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionCreateInput)
    data!: DefinedOrganizationFormSubmissionCreateInput;
}
