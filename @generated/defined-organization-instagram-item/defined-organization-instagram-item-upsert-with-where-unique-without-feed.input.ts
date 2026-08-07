import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemUpdateWithoutFeedInput } from './defined-organization-instagram-item-update-without-feed.input';
import { DefinedOrganizationInstagramItemCreateWithoutFeedInput } from './defined-organization-instagram-item-create-without-feed.input';

@InputType()
export class DefinedOrganizationInstagramItemUpsertWithWhereUniqueWithoutFeedInput {

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationInstagramItemUpdateWithoutFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateWithoutFeedInput)
    update!: DefinedOrganizationInstagramItemUpdateWithoutFeedInput;

    @Field(() => DefinedOrganizationInstagramItemCreateWithoutFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemCreateWithoutFeedInput)
    create!: DefinedOrganizationInstagramItemCreateWithoutFeedInput;
}
