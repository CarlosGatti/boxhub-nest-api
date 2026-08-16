import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DefinedOrganizationFormDefinitionMaxAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => String, {nullable:true})
    key?: string;

    @Field(() => String, {nullable:true})
    label?: string;

    @Field(() => String, {nullable:true})
    notificationEmail?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
