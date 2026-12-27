import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspAdministrativeAreaOrderByWithRelationInput } from '../csp-administrative-area/csp-administrative-area-order-by-with-relation.input';
import { CspPorterAssignmentOrderByRelationAggregateInput } from '../csp-porter-assignment/csp-porter-assignment-order-by-relation-aggregate.input';

@InputType()
export class CspPorterPositionOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    description?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    administrativeAreaId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    maxActiveAssignments?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspAdministrativeAreaOrderByWithRelationInput, {nullable:true})
    administrativeArea?: CspAdministrativeAreaOrderByWithRelationInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspPorterAssignmentOrderByRelationAggregateInput;
}
