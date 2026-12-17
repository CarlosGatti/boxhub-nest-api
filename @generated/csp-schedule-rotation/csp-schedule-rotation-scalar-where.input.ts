import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { JsonFilter } from '../prisma/json-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { IntFilter } from '../prisma/int-filter.input';

@InputType()
export class CspScheduleRotationScalarWhereInput {

    @Field(() => [CspScheduleRotationScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleRotationScalarWhereInput>;

    @Field(() => [CspScheduleRotationScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleRotationScalarWhereInput>;

    @Field(() => [CspScheduleRotationScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleRotationScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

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
}
