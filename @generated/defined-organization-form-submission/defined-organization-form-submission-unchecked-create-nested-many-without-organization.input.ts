import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput } from './defined-organization-form-submission-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput } from './defined-organization-form-submission-create-or-connect-without-organization.input';
import { DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope } from './defined-organization-form-submission-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';

@InputType()
export class DefinedOrganizationFormSubmissionUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationFormSubmissionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>>;
}
