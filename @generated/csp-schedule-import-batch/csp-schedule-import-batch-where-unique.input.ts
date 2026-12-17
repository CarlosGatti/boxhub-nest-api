import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleImportBatchWhereInput } from './csp-schedule-import-batch-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { CspScheduleUnitRelationFilter } from '../csp-schedule-unit/csp-schedule-unit-relation-filter.input';

@InputType()
export class CspScheduleImportBatchWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspScheduleImportBatchWhereInput], {nullable:true})
    AND?: Array<CspScheduleImportBatchWhereInput>;

    @Field(() => [CspScheduleImportBatchWhereInput], {nullable:true})
    OR?: Array<CspScheduleImportBatchWhereInput>;

    @Field(() => [CspScheduleImportBatchWhereInput], {nullable:true})
    NOT?: Array<CspScheduleImportBatchWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    fileSha256?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    status?: StringFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    report?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    appliedAt?: DateTimeNullableFilter;

    @Field(() => CspScheduleUnitRelationFilter, {nullable:true})
    unit?: CspScheduleUnitRelationFilter;
}
