import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntFilter } from '../prisma/int-filter.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class DefinedOrganizationFormDefinitionScalarWhereInput {

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormDefinitionScalarWhereInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormDefinitionScalarWhereInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormDefinitionScalarWhereInput>;

    @Field(() => IntFilter, {nullable:true})
    id?: IntFilter;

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
}
