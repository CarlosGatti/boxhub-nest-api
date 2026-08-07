import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '../prisma/defined-organization-role.enum';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { User } from '../user/user.model';

@ObjectType()
export class DefinedOrganizationMember {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => DefinedOrganizationRole, {nullable:false,defaultValue:'MEMBER'})
    role!: keyof typeof DefinedOrganizationRole;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => User, {nullable:false})
    user?: User;
}
