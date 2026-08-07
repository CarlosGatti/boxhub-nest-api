import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateWithoutFeedInput } from './defined-organization-instagram-item-create-without-feed.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput } from './defined-organization-instagram-item-create-or-connect-without-feed.input';
import { DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope } from './defined-organization-instagram-item-create-many-feed-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';

@InputType()
export class DefinedOrganizationInstagramItemUncheckedCreateNestedManyWithoutFeedInput {

    @Field(() => [DefinedOrganizationInstagramItemCreateWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateWithoutFeedInput)
    create?: Array<DefinedOrganizationInstagramItemCreateWithoutFeedInput>;

    @Field(() => [DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput)
    connectOrCreate?: Array<DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput>;

    @Field(() => DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope)
    createMany?: DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope;

    @Field(() => [DefinedOrganizationInstagramItemWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>>;
}
