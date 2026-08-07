import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutInstagramFeedInput } from './defined-organization-create-without-instagram-feed.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutInstagramFeedInput } from './defined-organization-create-or-connect-without-instagram-feed.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutInstagramFeedInput {

    @Field(() => DefinedOrganizationCreateWithoutInstagramFeedInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutInstagramFeedInput)
    create?: DefinedOrganizationCreateWithoutInstagramFeedInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutInstagramFeedInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutInstagramFeedInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutInstagramFeedInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
