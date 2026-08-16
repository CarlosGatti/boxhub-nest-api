import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryPostAvgAggregate {

    @Field(() => Float, {nullable:true})
    organizationId?: number;

    @Field(() => Float, {nullable:true})
    sortOrder?: number;

    @Field(() => Float, {nullable:true})
    createdByUserId?: number;
}
