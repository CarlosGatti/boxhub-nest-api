import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserCreateWithoutDefinedGalleryPostsCreatedInput } from './user-create-without-defined-gallery-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput } from './user-create-or-connect-without-defined-gallery-posts-created.input';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';

@InputType()
export class UserCreateNestedOneWithoutDefinedGalleryPostsCreatedInput {

    @Field(() => UserCreateWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateWithoutDefinedGalleryPostsCreatedInput)
    create?: UserCreateWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput, {nullable:true})
    @Type(() => UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput)
    connectOrCreate?: UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserWhereUniqueInput, {nullable:true})
    @Type(() => UserWhereUniqueInput)
    connect?: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;
}
