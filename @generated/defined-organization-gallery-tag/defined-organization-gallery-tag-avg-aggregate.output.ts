import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationGalleryTagAvgAggregate {

    @Field(() => Float, {nullable:true})
    organizationId?: number;
}
