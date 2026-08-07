import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedInstagramIntegrationOrderByWithRelationInput } from '../defined-instagram-integration/defined-instagram-integration-order-by-with-relation.input';

@InputType()
export class DefinedInstagramMediaOrderByWithRelationInput {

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

    @Field(() => DefinedInstagramIntegrationOrderByWithRelationInput, {nullable:true})
    integration?: DefinedInstagramIntegrationOrderByWithRelationInput;
}
