import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationMemberOrderByRelationAggregateInput } from '../defined-organization-member/defined-organization-member-order-by-relation-aggregate.input';
import { DefinedClientOrderByRelationAggregateInput } from '../defined-client/defined-client-order-by-relation-aggregate.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedOrderByWithRelationInput } from '../defined-organization-instagram-feed/defined-organization-instagram-feed-order-by-with-relation.input';

@InputType()
export class DefinedOrganizationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    name?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    slug?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    legalName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    website?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    active?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DefinedOrganizationMemberOrderByRelationAggregateInput, {nullable:true})
    members?: DefinedOrganizationMemberOrderByRelationAggregateInput;

    @Field(() => DefinedClientOrderByRelationAggregateInput, {nullable:true})
    @Type(() => DefinedClientOrderByRelationAggregateInput)
    clients?: DefinedClientOrderByRelationAggregateInput;

    @Field(() => DefinedOrganizationInstagramFeedOrderByWithRelationInput, {nullable:true})
    instagramFeed?: DefinedOrganizationInstagramFeedOrderByWithRelationInput;
}
