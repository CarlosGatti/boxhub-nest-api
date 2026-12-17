import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';

@InputType()
export class CspScheduleImportBatchScalarWhereInput {

    @Field(() => [CspScheduleImportBatchScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleImportBatchScalarWhereInput>;

    @Field(() => [CspScheduleImportBatchScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleImportBatchScalarWhereInput>;

    @Field(() => [CspScheduleImportBatchScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleImportBatchScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
