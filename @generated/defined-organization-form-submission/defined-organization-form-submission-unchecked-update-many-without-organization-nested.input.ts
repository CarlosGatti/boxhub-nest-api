import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput } from './defined-organization-form-submission-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput } from './defined-organization-form-submission-create-or-connect-without-organization.input';
import { DefinedOrganizationFormSubmissionUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-form-submission-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope } from './defined-organization-form-submission-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormSubmissionWhereUniqueInput } from './defined-organization-form-submission-where-unique.input';
import { DefinedOrganizationFormSubmissionUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-form-submission-update-with-where-unique-without-organization.input';
import { DefinedOrganizationFormSubmissionUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-form-submission-update-many-with-where-without-organization.input';
import { DefinedOrganizationFormSubmissionScalarWhereInput } from './defined-organization-form-submission-scalar-where.input';

@InputType()
export class DefinedOrganizationFormSubmissionUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationFormSubmissionCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationFormSubmissionCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationFormSubmissionUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationFormSubmissionCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationFormSubmissionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationFormSubmissionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationFormSubmissionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationFormSubmissionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationFormSubmissionWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationFormSubmissionUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationFormSubmissionUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationFormSubmissionUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationFormSubmissionScalarWhereInput>;
}
