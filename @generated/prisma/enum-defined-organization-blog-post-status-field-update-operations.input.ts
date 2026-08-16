import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostStatus } from './defined-organization-blog-post-status.enum';

@InputType()
export class EnumDefinedOrganizationBlogPostStatusFieldUpdateOperationsInput {

    @Field(() => DefinedOrganizationBlogPostStatus, {nullable:true})
    set?: keyof typeof DefinedOrganizationBlogPostStatus;
}
