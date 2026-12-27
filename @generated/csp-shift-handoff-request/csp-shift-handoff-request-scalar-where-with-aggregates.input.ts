import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';

@InputType()
export class CspShiftHandoffRequestScalarWhereWithAggregatesInput {

    @Field(() => [CspShiftHandoffRequestScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspShiftHandoffRequestScalarWhereWithAggregatesInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspShiftHandoffRequestScalarWhereWithAggregatesInput>;

    @Field(() => [CspShiftHandoffRequestScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspShiftHandoffRequestScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    handoffId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    requestId?: StringWithAggregatesFilter;
}
