import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationMemberCreateInput } from './defined-organization-member-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationMemberArgs {

    @Field(() => DefinedOrganizationMemberCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationMemberCreateInput)
    data!: DefinedOrganizationMemberCreateInput;
}
