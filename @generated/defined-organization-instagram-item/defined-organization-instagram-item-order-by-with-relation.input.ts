import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationInstagramFeedOrderByWithRelationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-order-by-with-relation.input';

@InputType()
export class DefinedOrganizationInstagramItemOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    feedId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    mediaType?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    mediaUrl?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    thumbnailUrl?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    permalink?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    caption?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    publishedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationInstagramFeedOrderByWithRelationInput, {nullable:true})
    feed?: DefinedOrganizationInstagramFeedOrderByWithRelationInput;
}
