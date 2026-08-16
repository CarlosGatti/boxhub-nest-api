import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionCreateInput } from './defined-organization-form-definition-create.input';
import { DefinedOrganizationFormDefinitionUpdateInput } from './defined-organization-form-definition-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationFormDefinitionArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;

    @Field(() => DefinedOrganizationFormDefinitionCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionCreateInput)
    create!: DefinedOrganizationFormDefinitionCreateInput;

    @Field(() => DefinedOrganizationFormDefinitionUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionUpdateInput)
    update!: DefinedOrganizationFormDefinitionUpdateInput;
}
