import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarWhereInput } from './csp-porter-work-calendar-where.input';
import { Type } from 'class-transformer';
import { CspPorterWorkCalendarOrderByWithAggregationInput } from './csp-porter-work-calendar-order-by-with-aggregation.input';
import { CspPorterWorkCalendarScalarFieldEnum } from './csp-porter-work-calendar-scalar-field.enum';
import { CspPorterWorkCalendarScalarWhereWithAggregatesInput } from './csp-porter-work-calendar-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspPorterWorkCalendarCountAggregateInput } from './csp-porter-work-calendar-count-aggregate.input';
import { CspPorterWorkCalendarMinAggregateInput } from './csp-porter-work-calendar-min-aggregate.input';
import { CspPorterWorkCalendarMaxAggregateInput } from './csp-porter-work-calendar-max-aggregate.input';

@ArgsType()
export class CspPorterWorkCalendarGroupByArgs {

    @Field(() => CspPorterWorkCalendarWhereInput, {nullable:true})
    @Type(() => CspPorterWorkCalendarWhereInput)
    where?: CspPorterWorkCalendarWhereInput;

    @Field(() => [CspPorterWorkCalendarOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspPorterWorkCalendarOrderByWithAggregationInput>;

    @Field(() => [CspPorterWorkCalendarScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspPorterWorkCalendarScalarFieldEnum>;

    @Field(() => CspPorterWorkCalendarScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspPorterWorkCalendarScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterWorkCalendarCountAggregateInput, {nullable:true})
    _count?: CspPorterWorkCalendarCountAggregateInput;

    @Field(() => CspPorterWorkCalendarMinAggregateInput, {nullable:true})
    _min?: CspPorterWorkCalendarMinAggregateInput;

    @Field(() => CspPorterWorkCalendarMaxAggregateInput, {nullable:true})
    _max?: CspPorterWorkCalendarMaxAggregateInput;
}
