import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionOrderByWithAggregationInput } from './csp-porter-calendar-exception-order-by-with-aggregation.input';
import { CspPorterCalendarExceptionScalarFieldEnum } from './csp-porter-calendar-exception-scalar-field.enum';
import { CspPorterCalendarExceptionScalarWhereWithAggregatesInput } from './csp-porter-calendar-exception-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCountAggregateInput } from './csp-porter-calendar-exception-count-aggregate.input';
import { CspPorterCalendarExceptionAvgAggregateInput } from './csp-porter-calendar-exception-avg-aggregate.input';
import { CspPorterCalendarExceptionSumAggregateInput } from './csp-porter-calendar-exception-sum-aggregate.input';
import { CspPorterCalendarExceptionMinAggregateInput } from './csp-porter-calendar-exception-min-aggregate.input';
import { CspPorterCalendarExceptionMaxAggregateInput } from './csp-porter-calendar-exception-max-aggregate.input';

@ArgsType()
export class CspPorterCalendarExceptionGroupByArgs {

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereInput)
    where?: CspPorterCalendarExceptionWhereInput;

    @Field(() => [CspPorterCalendarExceptionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<CspPorterCalendarExceptionOrderByWithAggregationInput>;

    @Field(() => [CspPorterCalendarExceptionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof CspPorterCalendarExceptionScalarFieldEnum>;

    @Field(() => CspPorterCalendarExceptionScalarWhereWithAggregatesInput, {nullable:true})
    having?: CspPorterCalendarExceptionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => CspPorterCalendarExceptionCountAggregateInput, {nullable:true})
    _count?: CspPorterCalendarExceptionCountAggregateInput;

    @Field(() => CspPorterCalendarExceptionAvgAggregateInput, {nullable:true})
    _avg?: CspPorterCalendarExceptionAvgAggregateInput;

    @Field(() => CspPorterCalendarExceptionSumAggregateInput, {nullable:true})
    _sum?: CspPorterCalendarExceptionSumAggregateInput;

    @Field(() => CspPorterCalendarExceptionMinAggregateInput, {nullable:true})
    _min?: CspPorterCalendarExceptionMinAggregateInput;

    @Field(() => CspPorterCalendarExceptionMaxAggregateInput, {nullable:true})
    _max?: CspPorterCalendarExceptionMaxAggregateInput;
}
