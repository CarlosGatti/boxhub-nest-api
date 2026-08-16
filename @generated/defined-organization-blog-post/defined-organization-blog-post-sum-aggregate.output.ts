import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationBlogPostSumAggregate {

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => Int, {nullable:true})
    readingTimeMinutes?: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;
}
