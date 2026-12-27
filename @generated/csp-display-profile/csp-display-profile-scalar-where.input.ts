import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDisplayThemeFilter } from '../prisma/enum-csp-display-theme-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspDisplayPrivacyModeFilter } from '../prisma/enum-csp-display-privacy-mode-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspDisplayProfileScalarWhereInput {

    @Field(() => [CspDisplayProfileScalarWhereInput], {nullable:true})
    AND?: Array<CspDisplayProfileScalarWhereInput>;

    @Field(() => [CspDisplayProfileScalarWhereInput], {nullable:true})
    OR?: Array<CspDisplayProfileScalarWhereInput>;

    @Field(() => [CspDisplayProfileScalarWhereInput], {nullable:true})
    NOT?: Array<CspDisplayProfileScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    name?: StringFilter;

    @Field(() => EnumCspDisplayThemeFilter, {nullable:true})
    theme?: EnumCspDisplayThemeFilter;

    @Field(() => StringFilter, {nullable:true})
    timezone?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    refreshSeconds?: IntFilter;

    @Field(() => EnumCspDisplayPrivacyModeFilter, {nullable:true})
    privacyMode?: EnumCspDisplayPrivacyModeFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
