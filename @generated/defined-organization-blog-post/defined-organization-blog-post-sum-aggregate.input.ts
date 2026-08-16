import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationBlogPostSumAggregateInput {

    @Field(() => Boolean, {nullable:true})
    organizationId?: true;

    @Field(() => Boolean, {nullable:true})
    readingTimeMinutes?: true;

    @Field(() => Boolean, {nullable:true})
    createdByUserId?: true;
}
