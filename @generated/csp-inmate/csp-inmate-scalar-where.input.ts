import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspInmateRecordStatusFilter } from '../prisma/enum-csp-inmate-record-status-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';

@InputType()
export class CspInmateScalarWhereInput {

    @Field(() => [CspInmateScalarWhereInput], {nullable:true})
    AND?: Array<CspInmateScalarWhereInput>;

    @Field(() => [CspInmateScalarWhereInput], {nullable:true})
    OR?: Array<CspInmateScalarWhereInput>;

    @Field(() => [CspInmateScalarWhereInput], {nullable:true})
    NOT?: Array<CspInmateScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    institutionalId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    firstName?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    lastName?: StringFilter;

    @Field(() => EnumCspInmateRecordStatusFilter, {nullable:true})
    recordStatus?: EnumCspInmateRecordStatusFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    archivedAt?: DateTimeNullableFilter;
}
