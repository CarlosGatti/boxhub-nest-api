import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemCreateWithoutFeedInput } from './defined-organization-instagram-item-create-without-feed.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput } from './defined-organization-instagram-item-create-or-connect-without-feed.input';
import { DefinedOrganizationInstagramItemUpsertWithWhereUniqueWithoutFeedInput } from './defined-organization-instagram-item-upsert-with-where-unique-without-feed.input';
import { DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope } from './defined-organization-instagram-item-create-many-feed-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { DefinedOrganizationInstagramItemUpdateWithWhereUniqueWithoutFeedInput } from './defined-organization-instagram-item-update-with-where-unique-without-feed.input';
import { DefinedOrganizationInstagramItemUpdateManyWithWhereWithoutFeedInput } from './defined-organization-instagram-item-update-many-with-where-without-feed.input';
import { DefinedOrganizationInstagramItemScalarWhereInput } from './defined-organization-instagram-item-scalar-where.input';

@InputType()
export class DefinedOrganizationInstagramItemUncheckedUpdateManyWithoutFeedNestedInput {

    @Field(() => [DefinedOrganizationInstagramItemCreateWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateWithoutFeedInput)
    create?: Array<DefinedOrganizationInstagramItemCreateWithoutFeedInput>;

    @Field(() => [DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput)
    connectOrCreate?: Array<DefinedOrganizationInstagramItemCreateOrConnectWithoutFeedInput>;

    @Field(() => [DefinedOrganizationInstagramItemUpsertWithWhereUniqueWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemUpsertWithWhereUniqueWithoutFeedInput)
    upsert?: Array<DefinedOrganizationInstagramItemUpsertWithWhereUniqueWithoutFeedInput>;

    @Field(() => DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope)
    createMany?: DefinedOrganizationInstagramItemCreateManyFeedInputEnvelope;

    @Field(() => [DefinedOrganizationInstagramItemWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationInstagramItemWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationInstagramItemWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationInstagramItemWhereUniqueInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedOrganizationInstagramItemUpdateWithWhereUniqueWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemUpdateWithWhereUniqueWithoutFeedInput)
    update?: Array<DefinedOrganizationInstagramItemUpdateWithWhereUniqueWithoutFeedInput>;

    @Field(() => [DefinedOrganizationInstagramItemUpdateManyWithWhereWithoutFeedInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemUpdateManyWithWhereWithoutFeedInput)
    updateMany?: Array<DefinedOrganizationInstagramItemUpdateManyWithWhereWithoutFeedInput>;

    @Field(() => [DefinedOrganizationInstagramItemScalarWhereInput], {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemScalarWhereInput)
    deleteMany?: Array<DefinedOrganizationInstagramItemScalarWhereInput>;
}
