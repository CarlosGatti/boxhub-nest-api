import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDisplaySessionMaxAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    profileId?: true;

    @Field(() => Boolean, {nullable:true})
    tokenHash?: true;

    @Field(() => Boolean, {nullable:true})
    expiresAt?: true;

    @Field(() => Boolean, {nullable:true})
    revokedAt?: true;

    @Field(() => Boolean, {nullable:true})
    lastSyncAt?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;
}
