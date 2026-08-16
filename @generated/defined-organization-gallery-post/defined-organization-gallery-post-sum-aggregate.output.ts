import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryPostSumAggregate {

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => Int, {nullable:true})
    sortOrder?: number;

    @Field(() => Int, {nullable:true})
    createdByUserId?: number;
}
