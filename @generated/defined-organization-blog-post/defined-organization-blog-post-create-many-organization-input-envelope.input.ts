import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationBlogPostCreateManyOrganizationInput } from './defined-organization-blog-post-create-many-organization.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedOrganizationBlogPostCreateManyOrganizationInputEnvelope {

    @Field(() => [DefinedOrganizationBlogPostCreateManyOrganizationInput], {nullable:false})
    @Type(() => DefinedOrganizationBlogPostCreateManyOrganizationInput)
    data!: Array<DefinedOrganizationBlogPostCreateManyOrganizationInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
