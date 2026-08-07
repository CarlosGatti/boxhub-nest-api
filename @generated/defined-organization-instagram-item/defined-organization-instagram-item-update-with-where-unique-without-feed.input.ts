import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemUpdateWithoutFeedInput } from './defined-organization-instagram-item-update-without-feed.input';

@InputType()
export class DefinedOrganizationInstagramItemUpdateWithWhereUniqueWithoutFeedInput {

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;

    @Field(() => DefinedOrganizationInstagramItemUpdateWithoutFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramItemUpdateWithoutFeedInput)
    data!: DefinedOrganizationInstagramItemUpdateWithoutFeedInput;
}
