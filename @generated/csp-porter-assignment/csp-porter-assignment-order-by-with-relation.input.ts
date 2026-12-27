import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspPorterPositionOrderByWithRelationInput } from '../csp-porter-position/csp-porter-position-order-by-with-relation.input';
import { CspInmateOrderByWithRelationInput } from '../csp-inmate/csp-inmate-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { CspPorterAssignmentOrderByRelationAggregateInput } from './csp-porter-assignment-order-by-relation-aggregate.input';
import { CspPorterAssignmentEventOrderByRelationAggregateInput } from '../csp-porter-assignment-event/csp-porter-assignment-event-order-by-relation-aggregate.input';

@InputType()
export class CspPorterAssignmentOrderByWithRelationInput {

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

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspPorterPositionOrderByWithRelationInput, {nullable:true})
    position?: CspPorterPositionOrderByWithRelationInput;

    @Field(() => CspInmateOrderByWithRelationInput, {nullable:true})
    inmate?: CspInmateOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    assignedBy?: UserOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    endedBy?: UserOrderByWithRelationInput;

    @Field(() => CspPorterAssignmentOrderByWithRelationInput, {nullable:true})
    replacesAssignment?: CspPorterAssignmentOrderByWithRelationInput;

    @Field(() => CspPorterAssignmentOrderByRelationAggregateInput, {nullable:true})
    replacementFor?: CspPorterAssignmentOrderByRelationAggregateInput;

    @Field(() => CspPorterAssignmentEventOrderByRelationAggregateInput, {nullable:true})
    events?: CspPorterAssignmentEventOrderByRelationAggregateInput;
}
