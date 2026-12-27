import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspOperationsFacilityOrderByWithRelationInput } from '../csp-operations-facility/csp-operations-facility-order-by-with-relation.input';
import { CspPorterPositionOrderByRelationAggregateInput } from '../csp-porter-position/csp-porter-position-order-by-relation-aggregate.input';

@InputType()
export class CspAdministrativeAreaOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    areaType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspOperationsFacilityOrderByWithRelationInput, {nullable:true})
    facility?: CspOperationsFacilityOrderByWithRelationInput;

    @Field(() => CspPorterPositionOrderByRelationAggregateInput, {nullable:true})
    porterPositions?: CspPorterPositionOrderByRelationAggregateInput;
}
