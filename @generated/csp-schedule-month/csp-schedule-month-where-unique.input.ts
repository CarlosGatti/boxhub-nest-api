import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleMonthUnitIdYearMonthCompoundUniqueInput } from './csp-schedule-month-unit-id-year-month-compound-unique.input';
import { CspScheduleMonthWhereInput } from './csp-schedule-month-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';
import { CspScheduleRevisionListRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-list-relation-filter.input';
import { CspScheduleRevisionNullableRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-nullable-relation-filter.input';

@InputType()
export class CspScheduleMonthWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    publishedRevisionId?: string;

    @Field(() => CspScheduleMonthUnitIdYearMonthCompoundUniqueInput, {nullable:true})
    unitId_year_month?: CspScheduleMonthUnitIdYearMonthCompoundUniqueInput;

    @Field(() => [CspScheduleMonthWhereInput], {nullable:true})
    AND?: Array<CspScheduleMonthWhereInput>;

    @Field(() => [CspScheduleMonthWhereInput], {nullable:true})
    OR?: Array<CspScheduleMonthWhereInput>;

    @Field(() => [CspScheduleMonthWhereInput], {nullable:true})
    NOT?: Array<CspScheduleMonthWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    year?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    month?: IntFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;

    @Field(() => CspScheduleRevisionListRelationFilter, {nullable:true})
    revisions?: CspScheduleRevisionListRelationFilter;

    @Field(() => CspScheduleRevisionNullableRelationFilter, {nullable:true})
    publishedRevision?: CspScheduleRevisionNullableRelationFilter;
}
