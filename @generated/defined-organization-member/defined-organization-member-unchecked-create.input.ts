import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '../prisma/defined-organization-role.enum';

@InputType()
export class DefinedOrganizationMemberUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => DefinedOrganizationRole, {nullable:true})
    role?: keyof typeof DefinedOrganizationRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
