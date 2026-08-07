import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DefinedOrganizationOrderByWithRelationInput } from '../defined-organization/defined-organization-order-by-with-relation.input';
import { UserOrderByWithRelationInput } from '../user/user-order-by-with-relation.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaOrderByRelationAggregateInput } from '../defined-instagram-media/defined-instagram-media-order-by-relation-aggregate.input';

@InputType()
export class DefinedInstagramIntegrationOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    instagramUserId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    username?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    profileUrl?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    accessTokenEncrypted?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    tokenExpiresAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    enabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageEnabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    lastSyncAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    connectedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    connectedByUserId?: SortOrderInput;

    @Field(() => DefinedOrganizationOrderByWithRelationInput, {nullable:true})
    organization?: DefinedOrganizationOrderByWithRelationInput;

    @Field(() => UserOrderByWithRelationInput, {nullable:true})
    @Type(() => UserOrderByWithRelationInput)
    connectedBy?: UserOrderByWithRelationInput;

    @Field(() => DefinedInstagramMediaOrderByRelationAggregateInput, {nullable:true})
    media?: DefinedInstagramMediaOrderByRelationAggregateInput;
}
