import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateInput } from './defined-organization-instagram-item-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationInstagramItemArgs {

    @Field(() => DefinedOrganizationInstagramItemCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemCreateInput)
    data!: DefinedOrganizationInstagramItemCreateInput;
}
