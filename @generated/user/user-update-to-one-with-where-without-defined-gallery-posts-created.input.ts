import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { UserWhereInput } from './user-where.input';
import { Type } from 'class-transformer';
import { UserUpdateWithoutDefinedGalleryPostsCreatedInput } from './user-update-without-defined-gallery-posts-created.input';

@InputType()
export class UserUpdateToOneWithWhereWithoutDefinedGalleryPostsCreatedInput {

    @Field(() => UserWhereInput, {nullable:true})
    @Type(() => UserWhereInput)
    where?: UserWhereInput;

    @Field(() => UserUpdateWithoutDefinedGalleryPostsCreatedInput, {nullable:false})
    @Type(() => UserUpdateWithoutDefinedGalleryPostsCreatedInput)
    data!: UserUpdateWithoutDefinedGalleryPostsCreatedInput;
}
