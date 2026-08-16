import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionCreateInput } from './defined-organization-form-submission-create.input';
import { DefinedOrganizationFormSubmissionUpdateInput } from './defined-organization-form-submission-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationFormSubmissionArgs {

    @Field(() => DefinedOrganizationFormSubmissionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationFormSubmissionCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionCreateInput)
    create!: DefinedOrganizationFormSubmissionCreateInput;

    @Field(() => DefinedOrganizationFormSubmissionUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateInput)
    update!: DefinedOrganizationFormSubmissionUpdateInput;
}
