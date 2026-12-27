import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspOperationsFacilityRelationFilter } from '../csp-operations-facility/csp-operations-facility-relation-filter.input';
import { CspPorterCalendarExceptionListRelationFilter } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-list-relation-filter.input';

@InputType()
export class CspPorterWorkCalendarWhereUniqueInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => [CspPorterWorkCalendarWhereInput], {nullable:true})
    AND?: Array<CspPorterWorkCalendarWhereInput>;

    @Field(() => [CspPorterWorkCalendarWhereInput], {nullable:true})
    OR?: Array<CspPorterWorkCalendarWhereInput>;

    @Field(() => [CspPorterWorkCalendarWhereInput], {nullable:true})
    NOT?: Array<CspPorterWorkCalendarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    facilityId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    timezone?: StringFilter;

    @Field(() => JsonFilter, {nullable:true})
    configuredWorkdays?: JsonFilter;

    @Field(() => BoolFilter, {nullable:true})
    active?: BoolFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => CspOperationsFacilityRelationFilter, {nullable:true})
    facility?: CspOperationsFacilityRelationFilter;

    @Field(() => CspPorterCalendarExceptionListRelationFilter, {nullable:true})
    exceptions?: CspPorterCalendarExceptionListRelationFilter;
}
