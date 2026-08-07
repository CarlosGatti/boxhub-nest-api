import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedInstagramMediaCountOrderByAggregateInput } from './defined-instagram-media-count-order-by-aggregate.input';
import { DefinedInstagramMediaMaxOrderByAggregateInput } from './defined-instagram-media-max-order-by-aggregate.input';
import { DefinedInstagramMediaMinOrderByAggregateInput } from './defined-instagram-media-min-order-by-aggregate.input';

@InputType()
export class DefinedInstagramMediaOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    instagramIntegrationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    instagramMediaId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    mediaType?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    mediaUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    thumbnailUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    permalink?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    caption?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    instagramCreatedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedInstagramMediaCountOrderByAggregateInput, {nullable:true})
    _count?: DefinedInstagramMediaCountOrderByAggregateInput;

    @Field(() => DefinedInstagramMediaMaxOrderByAggregateInput, {nullable:true})
    _max?: DefinedInstagramMediaMaxOrderByAggregateInput;

    @Field(() => DefinedInstagramMediaMinOrderByAggregateInput, {nullable:true})
    _min?: DefinedInstagramMediaMinOrderByAggregateInput;
}
