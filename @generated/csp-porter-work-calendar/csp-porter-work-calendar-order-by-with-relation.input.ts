import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspPorterCalendarExceptionOrderByRelationAggregateInput } from '../csp-porter-calendar-exception/csp-porter-calendar-exception-order-by-relation-aggregate.input';

@InputType()
export class CspPorterWorkCalendarOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    timezone?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    configuredWorkdays?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspPorterCalendarExceptionOrderByRelationAggregateInput, {nullable:true})
    exceptions?: CspPorterCalendarExceptionOrderByRelationAggregateInput;
}
