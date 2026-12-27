import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { CspHousingDayroomOrderByWithRelationInput } from '../csp-housing-dayroom/csp-housing-dayroom-order-by-with-relation.input';
import { CspHousingCellOrderByRelationAggregateInput } from '../csp-housing-cell/csp-housing-cell-order-by-relation-aggregate.input';

@InputType()
export class CspHousingTierOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    dayroomId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    code?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    label?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tierKind?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => CspHousingDayroomOrderByWithRelationInput, {nullable:true})
    dayroom?: CspHousingDayroomOrderByWithRelationInput;

    @Field(() => CspHousingCellOrderByRelationAggregateInput, {nullable:true})
    cells?: CspHousingCellOrderByRelationAggregateInput;
}
