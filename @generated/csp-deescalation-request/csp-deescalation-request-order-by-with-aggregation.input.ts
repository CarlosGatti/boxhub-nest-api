import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspDeescalationRequestCountOrderByAggregateInput } from './csp-deescalation-request-count-order-by-aggregate.input';
import { CspDeescalationRequestAvgOrderByAggregateInput } from './csp-deescalation-request-avg-order-by-aggregate.input';
import { CspDeescalationRequestMaxOrderByAggregateInput } from './csp-deescalation-request-max-order-by-aggregate.input';
import { CspDeescalationRequestMinOrderByAggregateInput } from './csp-deescalation-request-min-order-by-aggregate.input';
import { CspDeescalationRequestSumOrderByAggregateInput } from './csp-deescalation-request-sum-order-by-aggregate.input';

@InputType()
export class CspDeescalationRequestOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    publicId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    assignedTeamLabel?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    completedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    administrativeNote?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    createdShiftCode?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    responsibleTeamLabel?: SortOrderInput;

    @Field(() => CspDeescalationRequestCountOrderByAggregateInput, {nullable:true})
    _count?: CspDeescalationRequestCountOrderByAggregateInput;

    @Field(() => CspDeescalationRequestAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspDeescalationRequestAvgOrderByAggregateInput;

    @Field(() => CspDeescalationRequestMaxOrderByAggregateInput, {nullable:true})
    _max?: CspDeescalationRequestMaxOrderByAggregateInput;

    @Field(() => CspDeescalationRequestMinOrderByAggregateInput, {nullable:true})
    _min?: CspDeescalationRequestMinOrderByAggregateInput;

    @Field(() => CspDeescalationRequestSumOrderByAggregateInput, {nullable:true})
    _sum?: CspDeescalationRequestSumOrderByAggregateInput;
}
