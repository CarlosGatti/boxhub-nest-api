import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRevisionCountOrderByAggregateInput } from './csp-schedule-revision-count-order-by-aggregate.input';
import { CspScheduleRevisionAvgOrderByAggregateInput } from './csp-schedule-revision-avg-order-by-aggregate.input';
import { CspScheduleRevisionMaxOrderByAggregateInput } from './csp-schedule-revision-max-order-by-aggregate.input';
import { CspScheduleRevisionMinOrderByAggregateInput } from './csp-schedule-revision-min-order-by-aggregate.input';
import { CspScheduleRevisionSumOrderByAggregateInput } from './csp-schedule-revision-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleRevisionOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    scheduleMonthId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    version?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    publishReason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    parentRevisionId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    correctionNote?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleRevisionCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleRevisionCountOrderByAggregateInput;

    @Field(() => CspScheduleRevisionAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleRevisionAvgOrderByAggregateInput;

    @Field(() => CspScheduleRevisionMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleRevisionMaxOrderByAggregateInput;

    @Field(() => CspScheduleRevisionMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleRevisionMinOrderByAggregateInput;

    @Field(() => CspScheduleRevisionSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleRevisionSumOrderByAggregateInput;
}
