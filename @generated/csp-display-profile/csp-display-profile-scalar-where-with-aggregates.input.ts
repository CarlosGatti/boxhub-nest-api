import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspDisplayThemeWithAggregatesFilter } from '../prisma/enum-csp-display-theme-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumCspDisplayPrivacyModeWithAggregatesFilter } from '../prisma/enum-csp-display-privacy-mode-with-aggregates-filter.input';
import { BoolWithAggregatesFilter } from '../prisma/bool-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspDisplayProfileScalarWhereWithAggregatesInput {

    @Field(() => [CspDisplayProfileScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspDisplayProfileScalarWhereWithAggregatesInput>;

    @Field(() => [CspDisplayProfileScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspDisplayProfileScalarWhereWithAggregatesInput>;

    @Field(() => [CspDisplayProfileScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspDisplayProfileScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => EnumCspDisplayThemeWithAggregatesFilter, {nullable:true})
    theme?: EnumCspDisplayThemeWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    timezone?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    refreshSeconds?: IntWithAggregatesFilter;

    @Field(() => EnumCspDisplayPrivacyModeWithAggregatesFilter, {nullable:true})
    privacyMode?: EnumCspDisplayPrivacyModeWithAggregatesFilter;

    @Field(() => BoolWithAggregatesFilter, {nullable:true})
    active?: BoolWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
