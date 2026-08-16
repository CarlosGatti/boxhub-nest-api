import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionUpdateInput } from './defined-organization-form-submission-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationFormSubmissionArgs {

    @Field(() => DefinedOrganizationFormSubmissionUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateInput)
    data!: DefinedOrganizationFormSubmissionUpdateInput;

    @Field(() => DefinedOrganizationFormSubmissionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>;
}
