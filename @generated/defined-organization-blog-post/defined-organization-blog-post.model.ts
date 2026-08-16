import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from '../prisma/defined-organization-blog-post-status.enum';
import { DefinedOrganization } from '../defined-organization/defined-organization.model';
import { User } from '../user/user.model';

@ObjectType()
export class DefinedOrganizationBlogPost {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:false})
    title!: string;

    @Field(() => String, {nullable:true})
    excerpt!: string | null;

    @Field(() => String, {nullable:false})
    body!: string;

    @Field(() => String, {nullable:true})
    coverImageUrl!: string | null;

    @Field(() => String, {nullable:true})
    authorName!: string | null;

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:false,defaultValue:'DRAFT'})
    status!: keyof typeof DefinedOrganizationBlogPostStatus;

    @Field(() => Date, {nullable:true})
    publishedAt!: Date | null;

    @Field(() => [String], {nullable:true})
    tags!: Array<string>;

    @Field(() => String, {nullable:true})
    seoTitle!: string | null;

    @Field(() => String, {nullable:true})
    seoDescription!: string | null;

    @Field(() => Int, {nullable:true})
    readingTimeMinutes!: number | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => Int, {nullable:true})
    createdByUserId!: number | null;

    @Field(() => DefinedOrganization, {nullable:false})
    organization?: DefinedOrganization;

    @Field(() => User, {nullable:true})
    createdBy?: User | null;
}
