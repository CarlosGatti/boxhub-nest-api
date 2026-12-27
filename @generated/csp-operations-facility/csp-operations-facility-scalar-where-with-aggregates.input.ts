import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspOperationsFacilityScalarWhereWithAggregatesInput {

    @Field(() => [CspOperationsFacilityScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspOperationsFacilityScalarWhereWithAggregatesInput>;

    @Field(() => [CspOperationsFacilityScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspOperationsFacilityScalarWhereWithAggregatesInput>;

    @Field(() => [CspOperationsFacilityScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspOperationsFacilityScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    code?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    name?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    timezone?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    scheduleUnitId?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
