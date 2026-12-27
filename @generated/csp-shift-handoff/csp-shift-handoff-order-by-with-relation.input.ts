import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestOrderByRelationAggregateInput } from '../csp-shift-handoff-request/csp-shift-handoff-request-order-by-relation-aggregate.input';

@InputType()
export class CspShiftHandoffOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fromShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    toShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    handoffAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    acknowledgedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    acknowledgedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    note?: SortOrderInput;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    acknowledgedBy?: UserOrderByWithRelationInput;

    @Field(() => CspShiftHandoffRequestOrderByRelationAggregateInput, {nullable:true})
    requestLinks?: CspShiftHandoffRequestOrderByRelationAggregateInput;
}
