import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutMembersInput } from './defined-organization-update-without-members.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutMembersInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutMembersInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutMembersInput)
    data!: DefinedOrganizationUpdateWithoutMembersInput;
}
