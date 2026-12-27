import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspDisplayProfileOrderByWithRelationInput } from '../csp-display-profile/csp-display-profile-order-by-with-relation.input';

@InputType()
export class CspDisplaySessionOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    tokenHash?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    expiresAt?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    revokedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    lastSyncAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspDisplayProfileOrderByWithRelationInput, {nullable:true})
    profile?: CspDisplayProfileOrderByWithRelationInput;
}
