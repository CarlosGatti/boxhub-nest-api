import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';

@InputType()
export class DefinedOrganizationInstagramItemListRelationFilter {

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    every?: DefinedOrganizationInstagramItemWhereInput;

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    some?: DefinedOrganizationInstagramItemWhereInput;

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    none?: DefinedOrganizationInstagramItemWhereInput;
}
