import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { EnumCspScheduleRevisionStatusFilter } from '../prisma/enum-csp-schedule-revision-status-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspScheduleRevisionScalarWhereInput {

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleRevisionScalarWhereInput>;

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleRevisionScalarWhereInput>;

    @Field(() => [CspScheduleRevisionScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleRevisionScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    scheduleMonthId?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    version?: IntFilter;

    @Field(() => EnumCspScheduleRevisionStatusFilter, {nullable:true})
    status?: EnumCspScheduleRevisionStatusFilter;

    @Field(() => IntFilter, {nullable:true})
    lockVersion?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    createdByUserId?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    publishedAt?: DateTimeNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    publishReason?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    parentRevisionId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    correctionNote?: StringNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;
}
