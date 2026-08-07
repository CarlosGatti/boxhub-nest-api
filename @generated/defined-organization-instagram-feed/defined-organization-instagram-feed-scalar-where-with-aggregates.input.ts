import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput {

    @Field(() => [DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput>;

    @Field(() => [DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<DefinedOrganizationInstagramFeedScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    organizationId?: IntWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    homepageEnabled?: BoolWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    homepageLimit?: IntWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    username?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    profileUrl?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
