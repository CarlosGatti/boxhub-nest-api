import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserUpdateWithoutDefinedGalleryPostsCreatedInput } from './user-update-without-defined-gallery-posts-created.input';
import { Type } from 'class-transformer';
import { UserCreateWithoutDefinedGalleryPostsCreatedInput } from './user-create-without-defined-gallery-posts-created.input';
import { UserWhereInput } from './user-where.input';

@InputType()
export class UserUpsertWithoutDefinedGalleryPostsCreatedInput {

    @Field(() => UserUpdateWithoutDefinedGalleryPostsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedGalleryPostsCreatedInput)
    update!: UserUpdateWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserCreateWithoutDefinedGalleryPostsCreatedInput, {nullable:false})
    @Type(() => UserCreateWithoutDefinedGalleryPostsCreatedInput)
    create!: UserCreateWithoutDefinedGalleryPostsCreatedInput;

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;
}
