import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationMemberWhereInput } from './defined-organization-member-where.input';

@InputType()
export class DefinedOrganizationMemberListRelationFilter {

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    every?: DefinedOrganizationMemberWhereInput;

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    some?: DefinedOrganizationMemberWhereInput;

    @Field(() => DefinedOrganizationMemberWhereInput, {nullable:true})
    none?: DefinedOrganizationMemberWhereInput;
}
