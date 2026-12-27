import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspHousingAssignmentOrderByRelationAggregateInput } from '../csp-housing-assignment/csp-housing-assignment-order-by-relation-aggregate.input';
import { CspInmateTemporaryStatusOrderByRelationAggregateInput } from '../csp-inmate-temporary-status/csp-inmate-temporary-status-order-by-relation-aggregate.input';
import { CspDeescalationRequestOrderByRelationAggregateInput } from '../csp-deescalation-request/csp-deescalation-request-order-by-relation-aggregate.input';
import { CspPorterAssignmentOrderByRelationAggregateInput } from '../csp-porter-assignment/csp-porter-assignment-order-by-relation-aggregate.input';

@InputType()
export class CspInmateOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    institutionalId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    firstName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lastName?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    recordStatus?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    archivedAt?: SortOrderInput;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspHousingAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspHousingAssignmentOrderByRelationAggregateInput;

    @Field(() => CspInmateTemporaryStatusOrderByRelationAggregateInput, {nullable:true})
    temporaryStatus?: CspInmateTemporaryStatusOrderByRelationAggregateInput;

    @Field(() => CspDeescalationRequestOrderByRelationAggregateInput, {nullable:true})
    requests?: CspDeescalationRequestOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    porterAssignments?: CspPorterAssignmentOrderByRelationAggregateInput;
}
