import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput } from './defined-organization-form-definition-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput } from './defined-organization-form-definition-create-or-connect-without-organization.input';
import { DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope } from './defined-organization-form-definition-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';

@InputType()
export class DefinedOrganizationFormDefinitionUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput)
    create?: Array<DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedOrganizationFormDefinitionCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope)
    createMany?: DefinedOrganizationFormDefinitionCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedOrganizationFormDefinitionWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>>;
}
