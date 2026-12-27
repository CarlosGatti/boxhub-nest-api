import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspDisplayProfileCountOrderByAggregateInput } from './csp-display-profile-count-order-by-aggregate.input';
import { CspDisplayProfileAvgOrderByAggregateInput } from './csp-display-profile-avg-order-by-aggregate.input';
import { CspDisplayProfileMaxOrderByAggregateInput } from './csp-display-profile-max-order-by-aggregate.input';
import { CspDisplayProfileMinOrderByAggregateInput } from './csp-display-profile-min-order-by-aggregate.input';
import { CspDisplayProfileSumOrderByAggregateInput } from './csp-display-profile-sum-order-by-aggregate.input';

@InputType()
export class CspDisplayProfileOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    theme?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    refreshSeconds?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    privacyMode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspDisplayProfileCountOrderByAggregateInput, {nullable:true})
    _count?: CspDisplayProfileCountOrderByAggregateInput;

    @Field(() => CspDisplayProfileAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspDisplayProfileAvgOrderByAggregateInput;

    @Field(() => CspDisplayProfileMaxOrderByAggregateInput, {nullable:true})
    _max?: CspDisplayProfileMaxOrderByAggregateInput;

    @Field(() => CspDisplayProfileMinOrderByAggregateInput, {nullable:true})
    _min?: CspDisplayProfileMinOrderByAggregateInput;

    @Field(() => CspDisplayProfileSumOrderByAggregateInput, {nullable:true})
    _sum?: CspDisplayProfileSumOrderByAggregateInput;
}
