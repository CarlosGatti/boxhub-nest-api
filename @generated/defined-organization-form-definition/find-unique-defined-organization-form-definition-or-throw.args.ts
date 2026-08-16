import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueDefinedOrganizationFormDefinitionOrThrowArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;
}
