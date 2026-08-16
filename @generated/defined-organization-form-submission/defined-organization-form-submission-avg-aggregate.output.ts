import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationFormSubmissionAvgAggregate {

    @Field(() => Float, {nullable:true})
    organizationId?: number;
}
