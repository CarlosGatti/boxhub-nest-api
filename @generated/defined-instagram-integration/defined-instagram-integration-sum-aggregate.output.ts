import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramIntegrationSumAggregate {

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => Int, {nullable:true})
    homepageLimit?: number;

    @Field(() => Int, {nullable:true})
    connectedByUserId?: number;
}
