import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspScheduleTeamCountOrderByAggregateInput } from './csp-schedule-team-count-order-by-aggregate.input';
import { CspScheduleTeamAvgOrderByAggregateInput } from './csp-schedule-team-avg-order-by-aggregate.input';
import { CspScheduleTeamMaxOrderByAggregateInput } from './csp-schedule-team-max-order-by-aggregate.input';
import { CspScheduleTeamMinOrderByAggregateInput } from './csp-schedule-team-min-order-by-aggregate.input';
import { CspScheduleTeamSumOrderByAggregateInput } from './csp-schedule-team-sum-order-by-aggregate.input';

@InputType()
export class CspScheduleTeamOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => CspScheduleTeamCountOrderByAggregateInput, {nullable:true})
    _count?: CspScheduleTeamCountOrderByAggregateInput;

    @Field(() => CspScheduleTeamAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspScheduleTeamAvgOrderByAggregateInput;

    @Field(() => CspScheduleTeamMaxOrderByAggregateInput, {nullable:true})
    _max?: CspScheduleTeamMaxOrderByAggregateInput;

    @Field(() => CspScheduleTeamMinOrderByAggregateInput, {nullable:true})
    _min?: CspScheduleTeamMinOrderByAggregateInput;

    @Field(() => CspScheduleTeamSumOrderByAggregateInput, {nullable:true})
    _sum?: CspScheduleTeamSumOrderByAggregateInput;
}
