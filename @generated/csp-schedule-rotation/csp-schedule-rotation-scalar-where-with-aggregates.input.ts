import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { JsonWithAggregatesFilter } from '../prisma/json-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';

@InputType()
export class CspScheduleRotationScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleRotationScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleRotationScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleRotationScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleRotationScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleRotationScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleRotationScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    teamId?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    label?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    anchorDate?: DateTimeWithAggregatesFilter;

    @Field(() => JsonWithAggregatesFilter, {nullable:true})
    pattern?: JsonWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    effectiveFrom?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    effectiveTo?: DateTimeNullableWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    version?: IntWithAggregatesFilter;
}
