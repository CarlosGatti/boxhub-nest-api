import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspDisplayProfileFacilityIdCodeCompoundUniqueInput } from './csp-display-profile-facility-id-code-compound-unique.input';
import { CspDisplayProfileWhereInput } from './csp-display-profile-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspDisplayThemeFilter } from '../prisma/enum-csp-display-theme-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspDisplayPrivacyModeFilter } from '../prisma/enum-csp-display-privacy-mode-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspDisplaySessionListRelationFilter } from '../csp-display-session/csp-display-session-list-relation-filter.input';

@InputType()
export class CspDisplayProfileWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => CspDisplayProfileFacilityIdCodeCompoundUniqueInput, {nullable:true})
    facilityId_code?: CspDisplayProfileFacilityIdCodeCompoundUniqueInput;

    @Field(() => [CspDisplayProfileWhereInput], {nullable:true})
    AND?: Array<CspDisplayProfileWhereInput>;

    @Field(() => [CspDisplayProfileWhereInput], {nullable:true})
    OR?: Array<CspDisplayProfileWhereInput>;

    @Field(() => [CspDisplayProfileWhereInput], {nullable:true})
    NOT?: Array<CspDisplayProfileWhereInput>;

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

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspDisplaySessionListRelationFilter, {nullable:true})
    sessions?: CspDisplaySessionListRelationFilter;
}
