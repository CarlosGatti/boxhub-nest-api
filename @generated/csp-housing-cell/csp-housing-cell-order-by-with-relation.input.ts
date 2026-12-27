import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingTierOrderByWithRelationInput } from '../csp-housing-tier/csp-housing-tier-order-by-with-relation.input';
import { CspHousingAssignmentOrderByRelationAggregateInput } from '../csp-housing-assignment/csp-housing-assignment-order-by-relation-aggregate.input';

@InputType()
export class CspHousingCellOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tierId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    capacity?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingTierOrderByWithRelationInput, {nullable:true})
    tier?: CspHousingTierOrderByWithRelationInput;

    @Field(() => CspHousingAssignmentOrderByRelationAggregateInput, {nullable:true})
    assignments?: CspHousingAssignmentOrderByRelationAggregateInput;
}
