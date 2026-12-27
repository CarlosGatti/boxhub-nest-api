import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingPodOrderByWithRelationInput } from '../csp-housing-pod/csp-housing-pod-order-by-with-relation.input';
import { CspHousingTierOrderByRelationAggregateInput } from '../csp-housing-tier/csp-housing-tier-order-by-relation-aggregate.input';

@InputType()
export class CspHousingDayroomOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    podId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingPodOrderByWithRelationInput, {nullable:true})
    pod?: CspHousingPodOrderByWithRelationInput;

    @Field(() => CspHousingTierOrderByRelationAggregateInput, {nullable:true})
    tiers?: CspHousingTierOrderByRelationAggregateInput;
}
