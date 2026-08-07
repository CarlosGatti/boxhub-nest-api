import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyDefinedOrganizationInstagramItemArgs {

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereInput)
    where?: DefinedOrganizationInstagramItemWhereInput;
}
