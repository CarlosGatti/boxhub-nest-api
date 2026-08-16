import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class DefinedOrganizationGalleryMediaGalleryPostIdPositionCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    galleryPostId!: string;

    @Field(() => Int, {nullable:false})
    position!: number;
}
