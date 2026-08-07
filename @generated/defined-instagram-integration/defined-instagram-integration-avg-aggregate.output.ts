import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DefinedInstagramIntegrationAvgAggregate {

    @Field(() => Float, {nullable:true})
    organizationId?: number;

    @Field(() => Float, {nullable:true})
    homepageLimit?: number;

    @Field(() => Float, {nullable:true})
    connectedByUserId?: number;
}
