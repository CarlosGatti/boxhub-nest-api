import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspPorterCalendarExceptionCountOrderByAggregateInput } from './csp-porter-calendar-exception-count-order-by-aggregate.input';
import { CspPorterCalendarExceptionAvgOrderByAggregateInput } from './csp-porter-calendar-exception-avg-order-by-aggregate.input';
import { CspPorterCalendarExceptionMaxOrderByAggregateInput } from './csp-porter-calendar-exception-max-order-by-aggregate.input';
import { CspPorterCalendarExceptionMinOrderByAggregateInput } from './csp-porter-calendar-exception-min-order-by-aggregate.input';
import { CspPorterCalendarExceptionSumOrderByAggregateInput } from './csp-porter-calendar-exception-sum-order-by-aggregate.input';

@InputType()
export class CspPorterCalendarExceptionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    calendarId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    date?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    exceptionType?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    reason?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspPorterCalendarExceptionCountOrderByAggregateInput, {nullable:true})
    _count?: CspPorterCalendarExceptionCountOrderByAggregateInput;

    @Field(() => CspPorterCalendarExceptionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspPorterCalendarExceptionAvgOrderByAggregateInput;

    @Field(() => CspPorterCalendarExceptionMaxOrderByAggregateInput, {nullable:true})
    _max?: CspPorterCalendarExceptionMaxOrderByAggregateInput;

    @Field(() => CspPorterCalendarExceptionMinOrderByAggregateInput, {nullable:true})
    _min?: CspPorterCalendarExceptionMinOrderByAggregateInput;

    @Field(() => CspPorterCalendarExceptionSumOrderByAggregateInput, {nullable:true})
    _sum?: CspPorterCalendarExceptionSumOrderByAggregateInput;
}
