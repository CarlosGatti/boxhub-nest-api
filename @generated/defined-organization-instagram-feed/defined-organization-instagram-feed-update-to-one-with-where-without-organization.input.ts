import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput } from './defined-organization-instagram-feed-update-without-organization.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutOrganizationInput {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput)
    data!: DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput;
}
