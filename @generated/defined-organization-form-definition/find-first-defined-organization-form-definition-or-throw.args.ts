import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionOrderByWithRelationInput } from './defined-organization-form-definition-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionScalarFieldEnum } from './defined-organization-form-definition-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationFormDefinitionOrThrowArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereInput)
    where?: DefinedOrganizationFormDefinitionWhereInput;

    @Field(() => [DefinedOrganizationFormDefinitionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationFormDefinitionOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationFormDefinitionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationFormDefinitionScalarFieldEnum>;
}
