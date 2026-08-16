import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFieldUpdateOperationsInput } from '../prisma/string-field-update-operations.input';
import { NullableStringFieldUpdateOperationsInput } from '../prisma/nullable-string-field-update-operations.input';
import { EnumDefinedOrganizationBlogPostStatusFieldUpdateOperationsInput } from '../prisma/enum-defined-organization-blog-post-status-field-update-operations.input';
import { NullableDateTimeFieldUpdateOperationsInput } from '../prisma/nullable-date-time-field-update-operations.input';
import { DefinedOrganizationBlogPostUpdatetagsInput } from './defined-organization-blog-post-updatetags.input';
import { NullableIntFieldUpdateOperationsInput } from '../prisma/nullable-int-field-update-operations.input';
import { DateTimeFieldUpdateOperationsInput } from '../prisma/date-time-field-update-operations.input';
import { DefinedOrganizationUpdateOneRequiredWithoutBlogPostsNestedInput } from '../defined-organization/defined-organization-update-one-required-without-blog-posts-nested.input';
import { UserUpdateOneWithoutDefinedOrganizationBlogPostsCreatedNestedInput } from '../user/user-update-one-without-defined-organization-blog-posts-created-nested.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationBlogPostUpdateInput {

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    id?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    slug?: StringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    title?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    excerpt?: NullableStringFieldUpdateOperationsInput;

    @Field(() => StringFieldUpdateOperationsInput, {nullable:true})
    body?: StringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    coverImageUrl?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    authorName?: NullableStringFieldUpdateOperationsInput;

    @Field(() => EnumDefinedOrganizationBlogPostStatusFieldUpdateOperationsInput, {nullable:true})
    status?: EnumDefinedOrganizationBlogPostStatusFieldUpdateOperationsInput;

    @Field(() => NullableDateTimeFieldUpdateOperationsInput, {nullable:true})
    publishedAt?: NullableDateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationBlogPostUpdatetagsInput, {nullable:true})
    tags?: DefinedOrganizationBlogPostUpdatetagsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    seoTitle?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableStringFieldUpdateOperationsInput, {nullable:true})
    seoDescription?: NullableStringFieldUpdateOperationsInput;

    @Field(() => NullableIntFieldUpdateOperationsInput, {nullable:true})
    readingTimeMinutes?: NullableIntFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    createdAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DateTimeFieldUpdateOperationsInput, {nullable:true})
    updatedAt?: DateTimeFieldUpdateOperationsInput;

    @Field(() => DefinedOrganizationUpdateOneRequiredWithoutBlogPostsNestedInput, {nullable:true})
    organization?: DefinedOrganizationUpdateOneRequiredWithoutBlogPostsNestedInput;

    @Field(() => UserUpdateOneWithoutDefinedOrganizationBlogPostsCreatedNestedInput, {nullable:true})
    @Type(() => UserUpdateOneWithoutDefinedOrganizationBlogPostsCreatedNestedInput)
    createdBy?: UserUpdateOneWithoutDefinedOrganizationBlogPostsCreatedNestedInput;
}
