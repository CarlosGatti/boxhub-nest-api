import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput } from './defined-organization-form-submission-update-without-organization.input';
import { DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput } from './defined-organization-form-submission-create-without-organization.input';

@InputType()
export class DefinedOrganizationFormSubmissionUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationFormSubmissionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationFormSubmissionUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput)
    create!: DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput;
}
