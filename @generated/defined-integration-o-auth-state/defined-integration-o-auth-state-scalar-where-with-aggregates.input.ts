import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumIntegrationOAuthProviderWithAggregatesFilter } from '../prisma/enum-integration-o-auth-provider-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';

@InputType()
export class DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput {

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedIntegrationOAuthStateScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    token?: StringWithAggregatesFilter;

    @Field(() => EnumIntegrationOAuthProviderWithAggregatesFilter, {nullable:true})
    provider?: EnumIntegrationOAuthProviderWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    userId?: IntWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    expiresAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    consumedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;
}
