import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutMembersInput } from './defined-organization-update-without-members.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutMembersInput } from './defined-organization-create-without-members.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutMembersInput {

    @Field(() => DefinedOrganizationUpdateWithoutMembersInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutMembersInput)
    update!: DefinedOrganizationUpdateWithoutMembersInput;

    @Field(() => DefinedOrganizationCreateWithoutMembersInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutMembersInput)
    create!: DefinedOrganizationCreateWithoutMembersInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
