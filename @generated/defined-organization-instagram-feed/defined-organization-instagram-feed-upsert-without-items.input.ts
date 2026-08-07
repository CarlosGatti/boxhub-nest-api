import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedUpdateWithoutItemsInput } from './defined-organization-instagram-feed-update-without-items.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedCreateWithoutItemsInput } from './defined-organization-instagram-feed-create-without-items.input';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpsertWithoutItemsInput {

    @Field(() => DefinedOrganizationInstagramFeedUpdateWithoutItemsInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateWithoutItemsInput)
    update!: DefinedOrganizationInstagramFeedUpdateWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedCreateWithoutItemsInput)
    create!: DefinedOrganizationInstagramFeedCreateWithoutItemsInput;

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;
}
