import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedGalleryPostsCreatedInput } from './user-create-without-defined-gallery-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput } from './user-create-or-connect-without-defined-gallery-posts-created.input';
import { UserUpsertWithoutDefinedGalleryPostsCreatedInput } from './user-upsert-without-defined-gallery-posts-created.input';
import { UserWhereInput } from './user-where.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { UserUpdateToOneWithWhereWithoutDefinedGalleryPostsCreatedInput } from './user-update-to-one-with-where-without-defined-gallery-posts-created.input';

@InputType()
export class UserUpdateOneWithoutDefinedGalleryPostsCreatedNestedInput {

    @Field(() => UserCreateWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedGalleryPostsCreatedInput)
    create?: UserCreateWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserUpsertWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserUpsertWithoutDefinedGalleryPostsCreatedInput)
    upsert?: UserUpsertWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    disconnect?: UserWhereInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    delete?: UserWhereInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserUpdateToOneWithWhereWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserUpdateToOneWithWhereWithoutDefinedGalleryPostsCreatedInput)
    update?: UserUpdateToOneWithWhereWithoutDefinedGalleryPostsCreatedInput;
}
