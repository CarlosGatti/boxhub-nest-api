import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';

@InputType()
export class CspPorterWorkCalendarScalarWhereInput {

    @Field(() => [CspPorterWorkCalendarScalarWhereInput], {nullable:true})
    AND?: Array<CspPorterWorkCalendarScalarWhereInput>;

    @Field(() => [CspPorterWorkCalendarScalarWhereInput], {nullable:true})
    OR?: Array<CspPorterWorkCalendarScalarWhereInput>;

    @Field(() => [CspPorterWorkCalendarScalarWhereInput], {nullable:true})
    NOT?: Array<CspPorterWorkCalendarScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
