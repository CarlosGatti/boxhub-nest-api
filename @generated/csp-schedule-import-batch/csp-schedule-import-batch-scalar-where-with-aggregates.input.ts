import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';

@InputType()
export class CspScheduleImportBatchScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleImportBatchScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleImportBatchScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleImportBatchScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleImportBatchScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleImportBatchScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleImportBatchScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    fileSha256?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    status?: StringWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    report?: JsonNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    appliedAt?: DateTimeNullableWithAggregatesFilter;
}
