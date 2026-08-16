import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionUpdateWithoutOrganizationInput } from './defined-organization-form-definition-update-without-organization.input';
import { DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput } from './defined-organization-form-definition-create-without-organization.input';

@InputType()
export class DefinedOrganizationFormDefinitionUpsertWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;

    @Field(() => DefinedOrganizationFormDefinitionUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationFormDefinitionUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput)
    create!: DefinedOrganizationFormDefinitionCreateWithoutOrganizationInput;
}
