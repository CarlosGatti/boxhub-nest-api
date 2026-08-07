import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DefinedInstagramIntegrationCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    instagramUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    username?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileUrl?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    accessTokenEncrypted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tokenExpiresAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    enabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageEnabled?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lastSyncAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    connectedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    connectedByUserId?: keyof typeof SortOrder;
}
