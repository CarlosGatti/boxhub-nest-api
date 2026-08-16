import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput } from './defined-organization-form-submission-update-without-organization.input';

@InputType()
export class DefinedOrganizationFormSubmissionUpdateWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationFormSubmissionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput)
    data!: DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput;
}
