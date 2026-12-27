import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspAccountabilitySnapshotCountOrderByAggregateInput } from './csp-accountability-snapshot-count-order-by-aggregate.input';
import { CspAccountabilitySnapshotAvgOrderByAggregateInput } from './csp-accountability-snapshot-avg-order-by-aggregate.input';
import { CspAccountabilitySnapshotMaxOrderByAggregateInput } from './csp-accountability-snapshot-max-order-by-aggregate.input';
import { CspAccountabilitySnapshotMinOrderByAggregateInput } from './csp-accountability-snapshot-min-order-by-aggregate.input';
import { CspAccountabilitySnapshotSumOrderByAggregateInput } from './csp-accountability-snapshot-sum-order-by-aggregate.input';

@InputType()
export class CspAccountabilitySnapshotOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    capturedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    onGround?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    offGround?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    headcount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unverifiedCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reconciliationRequired?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    source?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    metadata?: SortOrderInput;

    @Field(() => CspAccountabilitySnapshotCountOrderByAggregateInput, {nullable:true})
    _count?: CspAccountabilitySnapshotCountOrderByAggregateInput;

    @Field(() => CspAccountabilitySnapshotAvgOrderByAggregateInput, {nullable:true})
    _avg?: CspAccountabilitySnapshotAvgOrderByAggregateInput;

    @Field(() => CspAccountabilitySnapshotMaxOrderByAggregateInput, {nullable:true})
    _max?: CspAccountabilitySnapshotMaxOrderByAggregateInput;

    @Field(() => CspAccountabilitySnapshotMinOrderByAggregateInput, {nullable:true})
    _min?: CspAccountabilitySnapshotMinOrderByAggregateInput;

    @Field(() => CspAccountabilitySnapshotSumOrderByAggregateInput, {nullable:true})
    _sum?: CspAccountabilitySnapshotSumOrderByAggregateInput;
}
