import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { JsonWithAggregatesFilter } from '../prisma/json-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput>;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    id?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    key?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => JsonWithAggregatesFilter, {nullable:true})
    schema?: JsonWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    notificationEmail?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
