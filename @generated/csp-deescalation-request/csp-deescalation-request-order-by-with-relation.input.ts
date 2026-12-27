import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspInmateOrderByWithRelationInput } from '../csp-inmate/csp-inmate-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { CspDeescalationRequestEventOrderByRelationAggregateInput } from '../csp-deescalation-request-event/csp-deescalation-request-event-order-by-relation-aggregate.input';
import { CspShiftHandoffRequestOrderByRelationAggregateInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-order-by-relation-aggregate.input';

@InputType()
export class CspDeescalationRequestOrderByWithRelationInput {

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

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspInmateOrderByWithRelationInput, {nullable:true})
    inmate?: CspInmateOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    requestedBy?: UserOrderByWithRelationInput;

    @Field(() => CspDeescalationRequestEventOrderByRelationAggregateInput, {nullable:true})
    events?: CspDeescalationRequestEventOrderByRelationAggregateInput;

    @Field(() => CspShiftHandoffRequestOrderByRelationAggregateInput, {nullable:true})
    handoffLinks?: CspShiftHandoffRequestOrderByRelationAggregateInput;
}
