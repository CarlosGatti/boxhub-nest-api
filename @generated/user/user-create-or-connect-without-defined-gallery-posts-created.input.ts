import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { UserWhereUniqueInput } from './user-where-unique.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedGalleryPostsCreatedInput } from './user-create-without-defined-gallery-posts-created.input';

@InputType()
export class UserCreateOrConnectWithoutDefinedGalleryPostsCreatedInput {

    @Field(() => UserWhereUniqueInput, {nullable:false})
    @Type(() => UserWhereUniqueInput)
    where!: Prisma.AtLeast<UserWhereUniqueInput, 'id' | 'email'>;

    @Field(() => UserCreateWithoutDefinedGalleryPostsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedGalleryPostsCreatedInput)
    create!: UserCreateWithoutDefinedGalleryPostsCreatedInput;
}
