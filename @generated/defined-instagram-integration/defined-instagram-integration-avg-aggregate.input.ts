import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedInstagramIntegrationAvgAggregateInput {

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;

    @Field(() => Boolean, {nullable:true})
    homepageLimit?: true;

    @Field(() => Boolean, {nullable:true})
    connectedByUserId?: true;
}
