import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspPorterWorkCalendarCountOrderByAggregateInput } from './csp-porter-work-calendar-count-order-by-aggregate.input';
import { CspPorterWorkCalendarMaxOrderByAggregateInput } from './csp-porter-work-calendar-max-order-by-aggregate.input';
import { CspPorterWorkCalendarMinOrderByAggregateInput } from './csp-porter-work-calendar-min-order-by-aggregate.input';

@InputType()
export class CspPorterWorkCalendarOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    configuredWorkdays?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspPorterWorkCalendarCountOrderByAggregateInput, {nullable:true})
    _count?: CspPorterWorkCalendarCountOrderByAggregateInput;

    @Field(() => CspPorterWorkCalendarMaxOrderByAggregateInput, {nullable:true})
    _max?: CspPorterWorkCalendarMaxOrderByAggregateInput;

    @Field(() => CspPorterWorkCalendarMinOrderByAggregateInput, {nullable:true})
    _min?: CspPorterWorkCalendarMinOrderByAggregateInput;
}
