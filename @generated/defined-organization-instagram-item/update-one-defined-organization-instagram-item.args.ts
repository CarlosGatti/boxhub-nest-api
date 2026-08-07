import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemUpdateInput } from './defined-organization-instagram-item-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationInstagramItemArgs {

    @Field(() => DefinedOrganizationInstagramItemUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateInput)
    data!: DefinedOrganizationInstagramItemUpdateInput;

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;
}
