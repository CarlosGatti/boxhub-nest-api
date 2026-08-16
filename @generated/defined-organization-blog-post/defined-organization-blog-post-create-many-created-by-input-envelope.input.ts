import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateManyCreatedByInput } from './defined-organization-blog-post-create-many-created-by.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationBlogPostCreateManyCreatedByInputEnvelope {

    @Field(() => [DefinedOrganizationBlogPostCreateManyCreatedByInput], {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateManyCreatedByInput)
    data!: Array<DefinedOrganizationBlogPostCreateManyCreatedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
