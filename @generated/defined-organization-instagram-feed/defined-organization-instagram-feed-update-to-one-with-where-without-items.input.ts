import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedUpdateWithoutItemsInput } from './defined-organization-instagram-feed-update-without-items.input';

@InputType()
export class DefinedOrganizationInstagramFeedUpdateToOneWithWhereWithoutItemsInput {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => DefinedOrganizationInstagramFeedUpdateWithoutItemsInput, {nullable:false})
    @Type(() => DefinedOrganizationInstagramFeedUpdateWithoutItemsInput)
    data!: DefinedOrganizationInstagramFeedUpdateWithoutItemsInput;
}
