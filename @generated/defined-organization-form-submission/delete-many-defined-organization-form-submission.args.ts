import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationFormSubmissionArgs {

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereInput)
    where?: DefinedOrganizationFormSubmissionWhereInput;
}
