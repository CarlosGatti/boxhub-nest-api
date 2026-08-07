import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemCreateInput } from './defined-organization-instagram-item-create.input';
import { DefinedOrganizationInstagramItemUpdateInput } from './defined-organization-instagram-item-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationInstagramItemArgs {

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationInstagramItemCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemCreateInput)
    create!: DefinedOrganizationInstagramItemCreateInput;

    @Field(() => DefinedOrganizationInstagramItemUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateInput)
    update!: DefinedOrganizationInstagramItemUpdateInput;
}
