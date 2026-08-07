import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '../prisma/defined-organization-role.enum';

@ObjectType()
export class DefinedOrganizationMemberMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    organizationId?: number;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => DefinedOrganizationRole, {nullable:true})
    role?: keyof typeof DefinedOrganizationRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
