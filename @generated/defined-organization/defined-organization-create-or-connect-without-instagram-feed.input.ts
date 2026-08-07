import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutInstagramFeedInput } from './defined-organization-create-without-instagram-feed.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutInstagramFeedInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutInstagramFeedInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutInstagramFeedInput)
    create!: DefinedOrganizationCreateWithoutInstagramFeedInput;
}
