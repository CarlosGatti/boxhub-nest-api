import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRotationWhereInput } from './csp-schedule-rotation-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';

@InputType()
export class CspScheduleRotationWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspScheduleRotationWhereInput], {nullable:true})
    AND?: Array<CspScheduleRotationWhereInput>;

    @Field(() => [CspScheduleRotationWhereInput], {nullable:true})
    OR?: Array<CspScheduleRotationWhereInput>;

    @Field(() => [CspScheduleRotationWhereInput], {nullable:true})
    NOT?: Array<CspScheduleRotationWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    teamId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    anchorDate?: DateTimeFilter;

    @Field(() => JsonFilter, {nullable:true})
    pattern?: JsonFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    effectiveFrom?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    effectiveTo?: DateTimeNullableFilter;

    @Field(() => IntFilter, {nullable:true})
    version?: IntFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;
}
