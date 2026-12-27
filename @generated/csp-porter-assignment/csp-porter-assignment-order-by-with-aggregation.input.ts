import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspPorterAssignmentCountOrderByAggregateInput } from './csp-porter-assignment-count-order-by-aggregate.input';
import { CspPorterAssignmentAvgOrderByAggregateInput } from './csp-porter-assignment-avg-order-by-aggregate.input';
import { CspPorterAssignmentMaxOrderByAggregateInput } from './csp-porter-assignment-max-order-by-aggregate.input';
import { CspPorterAssignmentMinOrderByAggregateInput } from './csp-porter-assignment-min-order-by-aggregate.input';
import { CspPorterAssignmentSumOrderByAggregateInput } from './csp-porter-assignment-sum-order-by-aggregate.input';

@InputType()
export class CspPorterAssignmentOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    positionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    voluntaryParticipationConfirmedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    assignedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    endedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    endReason?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    administrativeNote?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    replacesAssignmentId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspPorterAssignmentCountOrderByAggregateInput, {nullable:true})
    _count?: CspPorterAssignmentCountOrderByAggregateInput;

    @Field(() => CspPorterAssignmentAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspPorterAssignmentAvgOrderByAggregateInput;

    @Field(() => CspPorterAssignmentMaxOrderByAggregateInput, {nullable:true})
    _max?: CspPorterAssignmentMaxOrderByAggregateInput;

    @Field(() => CspPorterAssignmentMinOrderByAggregateInput, {nullable:true})
    _min?: CspPorterAssignmentMinOrderByAggregateInput;

    @Field(() => CspPorterAssignmentSumOrderByAggregateInput, {nullable:true})
    _sum?: CspPorterAssignmentSumOrderByAggregateInput;
}
