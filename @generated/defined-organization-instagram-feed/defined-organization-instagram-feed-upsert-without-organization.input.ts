import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput } from './defined-organization-instagram-feed-update-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput } from './defined-organization-instagram-feed-create-without-organization.input';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpsertWithoutOrganizationInput {

    @Field(() => DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput)
    update!: DefinedOrganizationInstagramFeedUpdateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput)
    create!: DefinedOrganizationInstagramFeedCreateWithoutOrganizationInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;
}
