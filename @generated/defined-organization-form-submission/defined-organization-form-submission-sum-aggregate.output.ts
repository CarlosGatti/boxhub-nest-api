import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationFormSubmissionSumAggregate {

    @Field(() => Int, {nullable:true})
    organizationId?: number;
}
