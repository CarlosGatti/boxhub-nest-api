import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspInmateRecordStatusWithAggregatesFilter } from '../prisma/enum-csp-inmate-record-status-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';

@InputType()
export class CspInmateScalarWhereWithAggregatesInput {

    @Field(() => [CspInmateScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspInmateScalarWhereWithAggregatesInput>;

    @Field(() => [CspInmateScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspInmateScalarWhereWithAggregatesInput>;

    @Field(() => [CspInmateScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspInmateScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    facilityId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    institutionalId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    firstName?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    lastName?: StringWithAggregatesFilter;

    @Field(() => EnumCspInmateRecordStatusWithAggregatesFilter, {nullable:true})
    recordStatus?: EnumCspInmateRecordStatusWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    archivedAt?: DateTimeNullableWithAggregatesFilter;
}
