import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionUpdateInput } from './defined-organization-form-definition-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationFormDefinitionArgs {

    @Field(() => DefinedOrganizationFormDefinitionUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionUpdateInput)
    data!: DefinedOrganizationFormDefinitionUpdateInput;

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;
}
