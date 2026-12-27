import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { UserNullableRelationFilter } from '../user/user-nullable-relation-filter.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestListRelationFilter } from '../csp-shift-handoff-request/csp-shift-handoff-request-list-relation-filter.input';

@InputType()
export class CspShiftHandoffWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspShiftHandoffWhereInput], {nullable:true})
    AND?: Array<CspShiftHandoffWhereInput>;

    @Field(() => [CspShiftHandoffWhereInput], {nullable:true})
    OR?: Array<CspShiftHandoffWhereInput>;

    @Field(() => [CspShiftHandoffWhereInput], {nullable:true})
    NOT?: Array<CspShiftHandoffWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    fromShiftCode?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    toShiftCode?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    handoffAt?: DateTimeFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    acknowledgedByUserId?: IntNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    acknowledgedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => UserNullableRelationFilter, {nullable:true})
    @Type(() => UserNullableRelationFilter)
    acknowledgedBy?: UserNullableRelationFilter;

    @Field(() => CspShiftHandoffRequestListRelationFilter, {nullable:true})
    requestLinks?: CspShiftHandoffRequestListRelationFilter;
}
