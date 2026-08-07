import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from '../prisma/defined-organization-role.enum';
import { DefinedOrganizationCreateNestedOneWithoutMembersInput } from '../defined-organization/defined-organization-create-nested-one-without-members.input';

@InputType()
export class DefinedOrganizationMemberCreateWithoutUserInput {

    @Field(() => DefinedOrganizationRole, {nullable:true})
    role?: keyof typeof DefinedOrganizationRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;

    @Field(() => DefinedOrganizationCreateNestedOneWithoutMembersInput, {nullable:false})
    organization!: DefinedOrganizationCreateNestedOneWithoutMembersInput;
}
