import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput } from './defined-organization-form-definition-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput } from './defined-organization-form-definition-create-or-connect-without-organization.input';
import { DefinedOrganizationFormDefinitionUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-organization-form-definition-upsert-with-where-unique-without-organization.input';
import { DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope } from './defined-organization-form-definition-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { DefinedOrganizationFormDefinitionUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-organization-form-definition-update-with-where-unique-without-organization.input';
import { DefinedOrganizationFormDefinitionUpdateManyWithWhereWithoutOrganizationInput } from './defined-organization-form-definition-update-many-with-where-without-organization.input';
import { DefinedOrganizationFormDefinitionScalarWhereInput } from './defined-organization-form-definition-scalar-where.input';

@InputType()
export class DefinedOrganizationFormDefinitionUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedOrganizationFormDefinitionUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationFormDefinitionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>>;

    @Field(() => [DefinedOrganizationFormDefinitionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>>;

    @Field(() => [DefinedOrganizationFormDefinitionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>>;

    @Field(() => [DefinedOrganizationFormDefinitionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>>;

    @Field(() => [DefinedOrganizationFormDefinitionUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedOrganizationFormDefinitionUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedOrganizationFormDefinitionUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationFormDefinitionScalarWhereInput>;
}
