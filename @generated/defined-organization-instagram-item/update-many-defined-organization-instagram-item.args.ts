import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemUpdateManyMutationInput } from './defined-organization-instagram-item-update-many-mutation.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';

@ArgsType()
export class UpdateManyDefinedOrganizationInstagramItemArgs {

    @Field(() => DefinedOrganizationInstagramItemUpdateManyMutationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateManyMutationInput)
    data!: DefinedOrganizationInstagramItemUpdateManyMutationInput;

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereInput)
    where?: DefinedOrganizationInstagramItemWhereInput;
}
