import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionOrganizationIdKeyCompoundUniqueInput } from './defined-organization-form-definition-organization-id-key-compound-unique.input';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';

@InputType()
export class DefinedOrganizationFormDefinitionWhereUniqueInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => DefinedOrganizationFormDefinitionOrganizationIdKeyCompoundUniqueInput, {nullable:true})
    organizationId_key?: DefinedOrganizationFormDefinitionOrganizationIdKeyCompoundUniqueInput;

    @Field(() => [DefinedOrganizationFormDefinitionWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormDefinitionWhereInput>;

    @Field(() => [DefinedOrganizationFormDefinitionWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormDefinitionWhereInput>;

    @Field(() => [DefinedOrganizationFormDefinitionWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormDefinitionWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    key?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    schema?: JsonFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    notificationEmail?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;
}
